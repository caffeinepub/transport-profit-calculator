import React from 'react';
import { useGetAllVehicles, useAllVehiclesMonthlyProfit, useFleetMonthlyProfit } from '@/hooks/useQueries';
import ProfitTable, { type ProfitRow } from './ProfitTable';
import type { Vehicle } from '../backend';
import { useCurrency } from '@/hooks/useCurrency';

interface MonthlyProfitTabProps {
  yearMonth: string;
}

const MonthlyProfitTab: React.FC<MonthlyProfitTabProps> = ({ yearMonth }) => {
  // Subscribe to currency changes so the table re-renders on currency switch
  useCurrency();

  const { data: vehicles = [], isLoading: vehiclesLoading } = useGetAllVehicles();
  const activeVehicles = vehicles.filter((v: Vehicle) => v.isActive);

  const { data: vehicleProfits = [], isLoading: profitsLoading } = useAllVehiclesMonthlyProfit(activeVehicles, yearMonth);
  const { data: fleetProfit = 0, isLoading: fleetLoading } = useFleetMonthlyProfit(yearMonth);

  const isLoading = vehiclesLoading || profitsLoading || fleetLoading;

  const rows: ProfitRow[] = activeVehicles.map((vehicle: Vehicle) => {
    const profitData = vehicleProfits.find(p => p.vehicleId === vehicle.id);
    const profit = profitData?.profit ?? 0;
    return {
      vehicleName: vehicle.name,
      income: profit >= 0 ? profit : 0,
      expenses: profit < 0 ? Math.abs(profit) : 0,
      profit,
    };
  });

  const totals: ProfitRow = {
    vehicleName: 'Fleet Total',
    income: rows.reduce((sum, r) => sum + r.income, 0),
    expenses: rows.reduce((sum, r) => sum + r.expenses, 0),
    profit: fleetProfit,
  };

  return (
    <ProfitTable rows={rows} totals={totals} isLoading={isLoading} />
  );
};

export default MonthlyProfitTab;

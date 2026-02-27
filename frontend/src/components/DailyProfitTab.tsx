import React from 'react';
import { useGetAllVehicles, useAllVehiclesDailyProfit, useFleetDailyProfit } from '@/hooks/useQueries';
import ProfitTable, { type ProfitRow } from './ProfitTable';
import type { Vehicle } from '../backend';
import { useCurrency } from '@/hooks/useCurrency';

interface DailyProfitTabProps {
  date: string;
}

const DailyProfitTab: React.FC<DailyProfitTabProps> = ({ date }) => {
  // Subscribe to currency changes so the table re-renders on currency switch
  useCurrency();

  const { data: vehicles = [], isLoading: vehiclesLoading } = useGetAllVehicles();
  const activeVehicles = vehicles.filter((v: Vehicle) => v.isActive);

  const { data: vehicleProfits = [], isLoading: profitsLoading } = useAllVehiclesDailyProfit(activeVehicles, date);
  const { data: fleetProfit = 0, isLoading: fleetLoading } = useFleetDailyProfit(date);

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

export default DailyProfitTab;

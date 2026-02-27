import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  TableFooter,
} from '@/components/ui/table';
import { formatCurrency, getProfitClass } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { useCurrency } from '@/hooks/useCurrency';

export interface ProfitRow {
  vehicleName: string;
  income: number;
  expenses: number;
  profit: number;
}

interface ProfitTableProps {
  rows: ProfitRow[];
  totals: ProfitRow;
  isLoading?: boolean;
}

const ProfitTable: React.FC<ProfitTableProps> = ({ rows, totals, isLoading }) => {
  const { currencyCode } = useCurrency();

  if (isLoading) {
    return (
      <div className="space-y-2 px-1">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-12 w-full rounded-lg bg-secondary" />
        ))}
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        No data available for this period.
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-border">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary hover:bg-secondary border-border">
            <TableHead className="text-muted-foreground text-xs font-semibold py-3 pl-4">Vehicle</TableHead>
            <TableHead className="text-muted-foreground text-xs font-semibold py-3 text-right">Income</TableHead>
            <TableHead className="text-muted-foreground text-xs font-semibold py-3 text-right">Expense</TableHead>
            <TableHead className="text-muted-foreground text-xs font-semibold py-3 text-right pr-4">Profit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, idx) => (
            <TableRow key={idx} className="border-border hover:bg-secondary/50">
              <TableCell className="text-foreground text-xs font-medium py-3 pl-4 max-w-[80px] truncate">
                {row.vehicleName}
              </TableCell>
              <TableCell className="text-xs py-3 text-right text-green-400">
                {formatCurrency(row.income, currencyCode)}
              </TableCell>
              <TableCell className="text-xs py-3 text-right text-red-400">
                {formatCurrency(row.expenses, currencyCode)}
              </TableCell>
              <TableCell className={cn('text-xs py-3 text-right font-semibold pr-4', getProfitClass(row.profit))}>
                {formatCurrency(row.profit, currencyCode)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow className="bg-primary/10 border-t-2 border-primary/30 hover:bg-primary/15">
            <TableCell className="text-primary font-bold text-xs py-3 pl-4">Fleet Total</TableCell>
            <TableCell className="text-xs py-3 text-right text-green-400 font-semibold">
              {formatCurrency(totals.income, currencyCode)}
            </TableCell>
            <TableCell className="text-xs py-3 text-right text-red-400 font-semibold">
              {formatCurrency(totals.expenses, currencyCode)}
            </TableCell>
            <TableCell className={cn('text-xs py-3 text-right font-bold pr-4', getProfitClass(totals.profit))}>
              {formatCurrency(totals.profit, currencyCode)}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  );
};

export default ProfitTable;

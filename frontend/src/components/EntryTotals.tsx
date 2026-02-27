import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { formatCurrency, getProfitClass } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useCurrency } from '@/hooks/useCurrency';

interface EntryTotalsProps {
  totalIncome: number;
  totalExpenses: number;
  netProfit: number;
}

const EntryTotals: React.FC<EntryTotalsProps> = ({ totalIncome, totalExpenses, netProfit }) => {
  const { currencyCode } = useCurrency();

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={14} className="text-green-400" />
            <span className="text-xs text-muted-foreground font-medium">Income</span>
          </div>
          <p className="font-display font-bold text-base text-green-400">{formatCurrency(totalIncome, currencyCode)}</p>
        </div>
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingDown size={14} className="text-red-400" />
            <span className="text-xs text-muted-foreground font-medium">Expenses</span>
          </div>
          <p className="font-display font-bold text-base text-red-400">{formatCurrency(totalExpenses, currencyCode)}</p>
        </div>
      </div>
      <div className={cn(
        'rounded-xl p-4 border',
        netProfit >= 0
          ? 'bg-green-500/10 border-green-500/20'
          : 'bg-red-500/10 border-red-500/20'
      )}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DollarSign size={16} className={netProfit >= 0 ? 'text-green-400' : 'text-red-400'} />
            <span className="text-sm font-semibold text-foreground">Net Profit</span>
          </div>
          <p className={cn('font-display font-bold text-xl', getProfitClass(netProfit))}>
            {formatCurrency(netProfit, currencyCode)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EntryTotals;

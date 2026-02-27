import React from 'react';
import { Trash2, ArrowUpCircle, ArrowDownCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { EntryType } from '../backend';
import { useCurrency } from '@/hooks/useCurrency';

export interface LocalEntry {
  id: string;
  vehicleId: bigint;
  date: string;
  entryType: EntryType;
  category: string;
  amount: number;
  notes: string | null;
}

interface EntryListProps {
  entries: LocalEntry[];
  onDelete: (id: string) => void;
  deletingId?: string | null;
}

const EntryList: React.FC<EntryListProps> = ({ entries, onDelete, deletingId }) => {
  const { currencyCode } = useCurrency();

  if (entries.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground text-sm">
        No entries yet. Add income or expenses above.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {entries.map((entry) => (
        <div
          key={entry.id}
          className="flex items-center gap-3 bg-card border border-border rounded-xl px-3 py-3 animate-fade-in"
        >
          <div className={cn(
            'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
            entry.entryType === EntryType.income
              ? 'bg-green-500/15'
              : 'bg-red-500/15'
          )}>
            {entry.entryType === EntryType.income
              ? <ArrowUpCircle size={16} className="text-green-400" />
              : <ArrowDownCircle size={16} className="text-red-400" />
            }
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground truncate">{entry.category}</span>
              <Badge
                variant="outline"
                className={cn(
                  'text-[9px] px-1.5 py-0 border-0 font-semibold uppercase flex-shrink-0',
                  entry.entryType === EntryType.income
                    ? 'bg-green-500/15 text-green-400'
                    : 'bg-red-500/15 text-red-400'
                )}
              >
                {entry.entryType}
              </Badge>
            </div>
            {entry.notes && (
              <p className="text-xs text-muted-foreground truncate mt-0.5">{entry.notes}</p>
            )}
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className={cn(
              'font-display font-semibold text-sm',
              entry.entryType === EntryType.income ? 'text-green-400' : 'text-red-400'
            )}>
              {entry.entryType === EntryType.income ? '+' : '-'}{formatCurrency(entry.amount, currencyCode)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
              onClick={() => onDelete(entry.id)}
              disabled={deletingId === entry.id}
            >
              <Trash2 size={13} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EntryList;

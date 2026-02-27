import React, { useState, useMemo } from 'react';
import { Globe, Check, ChevronDown, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CURRENCIES } from '@/lib/currencies';
import { useCurrency } from '@/hooks/useCurrency';
import { cn } from '@/lib/utils';

const CurrencyPicker: React.FC = () => {
  const { currencyCode, currency, setCurrency } = useCurrency();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    if (!q) return CURRENCIES;
    return CURRENCIES.filter(
      (c) =>
        c.code.toLowerCase().includes(q) ||
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q)
    );
  }, [search]);

  const handleSelect = (code: string) => {
    setCurrency(code);
    setOpen(false);
    setSearch('');
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="h-8 gap-1.5 border-border bg-secondary text-foreground hover:bg-secondary/80 hover:text-amber-brand px-2.5 text-xs font-semibold"
        >
          <Globe size={13} className="text-amber-brand flex-shrink-0" />
          <span className="hidden sm:inline">{currency?.symbol ?? '$'}</span>
          <span>{currencyCode}</span>
          <ChevronDown size={11} className="text-muted-foreground flex-shrink-0" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        className="w-72 p-0 bg-popover border-border shadow-lg"
        sideOffset={6}
      >
        <div className="p-3 border-b border-border">
          <p className="text-xs font-semibold text-foreground mb-2">Select Currency</p>
          <div className="relative">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search currency..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-7 h-8 text-xs bg-secondary border-border text-foreground placeholder:text-muted-foreground"
              autoFocus
            />
          </div>
        </div>
        <ScrollArea className="h-64">
          <div className="p-1">
            {filtered.length === 0 ? (
              <p className="text-xs text-muted-foreground text-center py-4">No currencies found.</p>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.code}
                  onClick={() => handleSelect(c.code)}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left transition-colors text-xs',
                    c.code === currencyCode
                      ? 'bg-primary/15 text-primary'
                      : 'text-foreground hover:bg-secondary'
                  )}
                >
                  <span className="w-8 font-bold text-amber-brand flex-shrink-0">{c.code}</span>
                  <span className="w-6 text-center text-muted-foreground flex-shrink-0">{c.symbol}</span>
                  <span className="flex-1 truncate text-muted-foreground">{c.name}</span>
                  {c.code === currencyCode && (
                    <Check size={12} className="text-primary flex-shrink-0" />
                  )}
                </button>
              ))
            )}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
};

export default CurrencyPicker;

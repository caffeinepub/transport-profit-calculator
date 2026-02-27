import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAddEntry } from '@/hooks/useQueries';
import { EntryType } from '../backend';
import { INCOME_CATEGORIES, EXPENSE_CATEGORIES } from '@/lib/utils';
import { Loader2, TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { LocalEntry } from './EntryList';
import { useCurrency } from '@/hooks/useCurrency';

interface EntryFormProps {
  vehicleId: bigint;
  date: string;
  onEntryAdded: (entry: LocalEntry) => void;
}

const EntryForm: React.FC<EntryFormProps> = ({ vehicleId, date, onEntryAdded }) => {
  const [entryType, setEntryType] = useState<EntryType>(EntryType.income);
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addEntry = useAddEntry();
  const { currencySymbol } = useCurrency();

  const categories = entryType === EntryType.income ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  const isCustom = category === '__custom__';
  const finalCategory = isCustom ? customCategory : category;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!finalCategory.trim()) newErrors.category = 'Category is required';
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) newErrors.amount = 'Enter a valid amount';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const numAmount = Number(amount);
    const notesVal = notes.trim() || null;

    try {
      await addEntry.mutateAsync({
        vehicleId,
        date,
        entryType,
        category: finalCategory.trim(),
        amount: numAmount,
        notes: notesVal,
      });

      const newEntry: LocalEntry = {
        id: `${Date.now()}-${Math.random()}`,
        vehicleId,
        date,
        entryType,
        category: finalCategory.trim(),
        amount: numAmount,
        notes: notesVal,
      };
      onEntryAdded(newEntry);

      // Reset form
      setCategory('');
      setCustomCategory('');
      setAmount('');
      setNotes('');
      setErrors({});
    } catch (err) {
      console.error('Failed to add entry:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Entry Type Toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => { setEntryType(EntryType.income); setCategory(''); }}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all',
            entryType === EntryType.income
              ? 'bg-green-500/20 text-green-400 border border-green-500/40'
              : 'bg-secondary text-muted-foreground border border-transparent hover:border-border'
          )}
        >
          <TrendingUp size={15} />
          Income
        </button>
        <button
          type="button"
          onClick={() => { setEntryType(EntryType.expense); setCategory(''); }}
          className={cn(
            'flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all',
            entryType === EntryType.expense
              ? 'bg-red-500/20 text-red-400 border border-red-500/40'
              : 'bg-secondary text-muted-foreground border border-transparent hover:border-border'
          )}
        >
          <TrendingDown size={15} />
          Expense
        </button>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Category</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="bg-secondary border-border text-foreground h-11">
            <SelectValue placeholder="Select category..." />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat} className="text-foreground">{cat}</SelectItem>
            ))}
            <SelectItem value="__custom__" className="text-primary">+ Custom Category</SelectItem>
          </SelectContent>
        </Select>
        {isCustom && (
          <Input
            placeholder="Enter custom category"
            value={customCategory}
            onChange={(e) => setCustomCategory(e.target.value)}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-11 mt-2"
          />
        )}
        {errors.category && <p className="text-xs text-destructive">{errors.category}</p>}
      </div>

      {/* Amount */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Amount ({currencySymbol})</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium pointer-events-none">
            {currencySymbol}
          </span>
          <Input
            type="number"
            min="0"
            step="0.01"
            placeholder="0.00"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-11 pl-8"
          />
        </div>
        {errors.amount && <p className="text-xs text-destructive">{errors.amount}</p>}
      </div>

      {/* Notes */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium text-foreground">Notes <span className="text-muted-foreground font-normal">(optional)</span></Label>
        <Textarea
          placeholder="Add a note..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground resize-none min-h-[72px]"
          rows={2}
        />
      </div>

      {addEntry.isError && (
        <p className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2">
          Failed to add entry. Please try again.
        </p>
      )}

      <Button
        type="submit"
        className="w-full h-11 bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
        disabled={addEntry.isPending}
      >
        {addEntry.isPending ? (
          <><Loader2 size={16} className="animate-spin mr-2" />Adding...</>
        ) : (
          `Add ${entryType === EntryType.income ? 'Income' : 'Expense'}`
        )}
      </Button>
    </form>
  );
};

export default EntryForm;

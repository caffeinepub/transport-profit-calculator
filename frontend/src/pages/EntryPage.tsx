import React, { useState, useCallback } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllVehicles } from '@/hooks/useQueries';
import EntryForm from '@/components/EntryForm';
import EntryList, { type LocalEntry } from '@/components/EntryList';
import EntryTotals from '@/components/EntryTotals';
import EmptyState from '@/components/EmptyState';
import { formatDate } from '@/lib/utils';
import { EntryType } from '../backend';
import type { Vehicle } from '../backend';
import { CalendarDays } from 'lucide-react';

const EntryPage: React.FC = () => {
  const { data: vehicles = [], isLoading: vehiclesLoading } = useGetAllVehicles();
  const activeVehicles = vehicles.filter((v: Vehicle) => v.isActive);

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(formatDate(new Date()));
  const [entries, setEntries] = useState<LocalEntry[]>([]);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const selectedVehicle = activeVehicles.find((v: Vehicle) => v.id.toString() === selectedVehicleId);

  const handleEntryAdded = useCallback((entry: LocalEntry) => {
    setEntries(prev => [entry, ...prev]);
  }, []);

  const handleDeleteEntry = useCallback((id: string) => {
    setDeletingId(id);
    // Optimistic delete from local state
    setTimeout(() => {
      setEntries(prev => prev.filter(e => e.id !== id));
      setDeletingId(null);
    }, 300);
  }, []);

  // Filter entries for current vehicle + date
  const filteredEntries = entries.filter(
    e => e.vehicleId.toString() === selectedVehicleId && e.date === selectedDate
  );

  const totalIncome = filteredEntries
    .filter(e => e.entryType === EntryType.income)
    .reduce((sum, e) => sum + e.amount, 0);

  const totalExpenses = filteredEntries
    .filter(e => e.entryType === EntryType.expense)
    .reduce((sum, e) => sum + e.amount, 0);

  const netProfit = totalIncome - totalExpenses;

  return (
    <div className="px-4 py-5 space-y-5 animate-fade-in">
      {/* Page Header */}
      <div>
        <h2 className="font-display font-bold text-xl text-foreground">Daily Entry</h2>
        <p className="text-xs text-muted-foreground mt-0.5">Record income & expenses per vehicle</p>
      </div>

      {/* Vehicle & Date Selection */}
      <div className="bg-card border border-border rounded-xl p-4 space-y-3">
        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground">Vehicle</Label>
          {vehiclesLoading ? (
            <Skeleton className="h-11 w-full rounded-lg bg-secondary" />
          ) : activeVehicles.length === 0 ? (
            <div className="text-sm text-muted-foreground bg-secondary rounded-lg px-3 py-2.5">
              No vehicles available. Add a vehicle first.
            </div>
          ) : (
            <Select value={selectedVehicleId} onValueChange={setSelectedVehicleId}>
              <SelectTrigger className="bg-secondary border-border text-foreground h-11">
                <SelectValue placeholder="Select a vehicle..." />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                {activeVehicles.map((v: Vehicle) => (
                  <SelectItem key={v.id.toString()} value={v.id.toString()} className="text-foreground">
                    {v.name} — {v.registrationNumber}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>

        <div className="space-y-1.5">
          <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
            <CalendarDays size={14} />
            Date
          </Label>
          <Input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-secondary border-border text-foreground h-11"
          />
        </div>
      </div>

      {/* No vehicle selected */}
      {!selectedVehicleId && activeVehicles.length > 0 && (
        <EmptyState
          message="Select a vehicle"
          subMessage="Choose a vehicle and date to start recording entries."
        />
      )}

      {/* No vehicles at all */}
      {!vehiclesLoading && activeVehicles.length === 0 && (
        <EmptyState
          message="No vehicles found"
          subMessage="Go to the Vehicles tab to add your fleet."
        />
      )}

      {/* Entry Form & List */}
      {selectedVehicle && (
        <>
          {/* Totals */}
          <EntryTotals
            totalIncome={totalIncome}
            totalExpenses={totalExpenses}
            netProfit={netProfit}
          />

          {/* Add Entry Form */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-4">Add Entry</h3>
            <EntryForm
              vehicleId={selectedVehicle.id}
              date={selectedDate}
              onEntryAdded={handleEntryAdded}
            />
          </div>

          {/* Entry List */}
          <div className="bg-card border border-border rounded-xl p-4">
            <h3 className="font-display font-semibold text-sm text-foreground mb-3">
              Today's Entries
              {filteredEntries.length > 0 && (
                <span className="ml-2 text-xs text-muted-foreground font-normal">
                  ({filteredEntries.length})
                </span>
              )}
            </h3>
            <EntryList
              entries={filteredEntries}
              onDelete={handleDeleteEntry}
              deletingId={deletingId}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default EntryPage;

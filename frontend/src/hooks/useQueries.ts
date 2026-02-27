import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { EntryType, type Vehicle } from '../backend';

// ─── Vehicle Queries ───────────────────────────────────────────────────────────

export function useGetAllVehicles() {
  const { actor, isFetching } = useActor();
  return useQuery<Vehicle[]>({
    queryKey: ['vehicles'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVehicles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddVehicle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, vehicleType, registrationNumber }: { name: string; vehicleType: string; registrationNumber: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addVehicle(name, vehicleType, registrationNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });
}

export function useUpdateVehicle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, name, vehicleType, registrationNumber, isActive }: { id: bigint; name: string; vehicleType: string; registrationNumber: string; isActive: boolean }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.updateVehicle(id, name, vehicleType, registrationNumber, isActive);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
    },
  });
}

export function useDeleteVehicle() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.deleteVehicle(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] });
      queryClient.invalidateQueries({ queryKey: ['entries'] });
      queryClient.invalidateQueries({ queryKey: ['profit'] });
    },
  });
}

// ─── Entry Queries ─────────────────────────────────────────────────────────────

export function useAddEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      vehicleId,
      date,
      entryType,
      category,
      amount,
      notes,
    }: {
      vehicleId: bigint;
      date: string;
      entryType: EntryType;
      category: string;
      amount: number;
      notes: string | null;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addEntry(vehicleId, date, entryType, category, amount, notes);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['profit'] });
      queryClient.invalidateQueries({ queryKey: ['dailyProfit', variables.vehicleId.toString(), variables.date] });
      queryClient.invalidateQueries({ queryKey: ['fleetDailyProfit', variables.date] });
      const yearMonth = variables.date.substring(0, 7);
      queryClient.invalidateQueries({ queryKey: ['monthlyProfit', variables.vehicleId.toString(), yearMonth] });
      queryClient.invalidateQueries({ queryKey: ['fleetMonthlyProfit', yearMonth] });
    },
  });
}

// ─── Profit Queries ────────────────────────────────────────────────────────────

export function useVehicleDailyProfit(vehicleId: bigint | null, date: string) {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ['dailyProfit', vehicleId?.toString(), date],
    queryFn: async () => {
      if (!actor || vehicleId === null) return 0;
      return actor.getVehicleDailyProfit(vehicleId, date);
    },
    enabled: !!actor && !isFetching && vehicleId !== null && !!date,
  });
}

export function useVehicleMonthlyProfit(vehicleId: bigint | null, yearMonth: string) {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ['monthlyProfit', vehicleId?.toString(), yearMonth],
    queryFn: async () => {
      if (!actor || vehicleId === null) return 0;
      return actor.getVehicleMonthlyProfit(vehicleId, yearMonth);
    },
    enabled: !!actor && !isFetching && vehicleId !== null && !!yearMonth,
  });
}

export function useFleetDailyProfit(date: string) {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ['fleetDailyProfit', date],
    queryFn: async () => {
      if (!actor) return 0;
      return actor.getFleetDailyProfit(date);
    },
    enabled: !!actor && !isFetching && !!date,
  });
}

export function useFleetMonthlyProfit(yearMonth: string) {
  const { actor, isFetching } = useActor();
  return useQuery<number>({
    queryKey: ['fleetMonthlyProfit', yearMonth],
    queryFn: async () => {
      if (!actor) return 0;
      return actor.getFleetMonthlyProfit(yearMonth);
    },
    enabled: !!actor && !isFetching && !!yearMonth,
  });
}

// ─── Per-vehicle profit for dashboard ─────────────────────────────────────────

export function useAllVehiclesDailyProfit(vehicles: Vehicle[], date: string) {
  const { actor, isFetching } = useActor();
  return useQuery<{ vehicleId: bigint; profit: number }[]>({
    queryKey: ['allVehiclesDailyProfit', vehicles.map(v => v.id.toString()).join(','), date],
    queryFn: async () => {
      if (!actor || vehicles.length === 0) return [];
      const results = await Promise.all(
        vehicles.map(async (v) => ({
          vehicleId: v.id,
          profit: await actor.getVehicleDailyProfit(v.id, date),
        }))
      );
      return results;
    },
    enabled: !!actor && !isFetching && vehicles.length > 0 && !!date,
  });
}

export function useAllVehiclesMonthlyProfit(vehicles: Vehicle[], yearMonth: string) {
  const { actor, isFetching } = useActor();
  return useQuery<{ vehicleId: bigint; profit: number }[]>({
    queryKey: ['allVehiclesMonthlyProfit', vehicles.map(v => v.id.toString()).join(','), yearMonth],
    queryFn: async () => {
      if (!actor || vehicles.length === 0) return [];
      const results = await Promise.all(
        vehicles.map(async (v) => ({
          vehicleId: v.id,
          profit: await actor.getVehicleMonthlyProfit(v.id, yearMonth),
        }))
      );
      return results;
    },
    enabled: !!actor && !isFetching && vehicles.length > 0 && !!yearMonth,
  });
}

import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useGetAllVehicles } from '@/hooks/useQueries';
import VehicleCard from '@/components/VehicleCard';
import VehicleFormDialog from '@/components/VehicleFormDialog';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog';
import EmptyState from '@/components/EmptyState';
import type { Vehicle } from '../backend';

const VehiclesPage: React.FC = () => {
  const { data: vehicles = [], isLoading } = useGetAllVehicles();
  const activeVehicles = vehicles.filter((v: Vehicle) => v.isActive);

  const [formOpen, setFormOpen] = useState(false);
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null);
  const [deleteVehicle, setDeleteVehicle] = useState<Vehicle | null>(null);

  const handleEdit = (vehicle: Vehicle) => {
    setEditVehicle(vehicle);
    setFormOpen(true);
  };

  const handleDeactivate = (vehicle: Vehicle) => {
    setDeleteVehicle(vehicle);
  };

  const handleFormClose = (open: boolean) => {
    setFormOpen(open);
    if (!open) setEditVehicle(null);
  };

  return (
    <div className="px-4 py-5 space-y-4 animate-fade-in">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display font-bold text-xl text-foreground">My Fleet</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {activeVehicles.length} active vehicle{activeVehicles.length !== 1 ? 's' : ''}
          </p>
        </div>
        <Button
          onClick={() => { setEditVehicle(null); setFormOpen(true); }}
          className="bg-primary text-primary-foreground font-semibold h-10 px-4 rounded-xl hover:bg-primary/90 shadow-amber"
        >
          <Plus size={16} className="mr-1.5" />
          Add Vehicle
        </Button>
      </div>

      {/* Vehicle List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-24 w-full rounded-xl bg-secondary" />
          ))}
        </div>
      ) : activeVehicles.length === 0 ? (
        <EmptyState
          message="No vehicles yet"
          subMessage="Add your first vehicle to start tracking profits."
          action={
            <Button
              onClick={() => setFormOpen(true)}
              className="bg-primary text-primary-foreground font-semibold h-11 px-6 rounded-xl hover:bg-primary/90"
            >
              <Plus size={16} className="mr-2" />
              Add Your First Vehicle
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {activeVehicles.map((vehicle: Vehicle) => (
            <VehicleCard
              key={vehicle.id.toString()}
              vehicle={vehicle}
              onEdit={handleEdit}
              onDeactivate={handleDeactivate}
            />
          ))}
        </div>
      )}

      {/* Dialogs */}
      <VehicleFormDialog
        open={formOpen}
        onOpenChange={handleFormClose}
        vehicle={editVehicle}
      />
      <DeleteConfirmDialog
        open={!!deleteVehicle}
        onOpenChange={(open) => { if (!open) setDeleteVehicle(null); }}
        vehicle={deleteVehicle}
      />
    </div>
  );
};

export default VehiclesPage;

import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import VehicleForm from './VehicleForm';
import type { Vehicle } from '../backend';

interface VehicleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle?: Vehicle | null;
}

const VehicleFormDialog: React.FC<VehicleFormDialogProps> = ({ open, onOpenChange, vehicle }) => {
  const isEditing = !!vehicle;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border text-foreground max-w-[90vw] rounded-2xl sm:max-w-[400px]">
        <DialogHeader>
          <DialogTitle className="font-display text-lg text-foreground">
            {isEditing ? 'Edit Vehicle' : 'Add New Vehicle'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            {isEditing ? 'Update the vehicle details below.' : 'Enter the details for your new vehicle.'}
          </DialogDescription>
        </DialogHeader>
        <VehicleForm
          vehicle={vehicle}
          onSuccess={() => onOpenChange(false)}
          onCancel={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
};

export default VehicleFormDialog;

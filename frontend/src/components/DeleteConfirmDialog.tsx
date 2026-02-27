import React from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import { useDeleteVehicle } from '@/hooks/useQueries';
import type { Vehicle } from '../backend';
import { Loader2 } from 'lucide-react';

interface DeleteConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: Vehicle | null;
}

const DeleteConfirmDialog: React.FC<DeleteConfirmDialogProps> = ({ open, onOpenChange, vehicle }) => {
  const deleteVehicle = useDeleteVehicle();

  const handleConfirm = async () => {
    if (!vehicle) return;
    try {
      await deleteVehicle.mutateAsync(vehicle.id);
      onOpenChange(false);
    } catch (err) {
      console.error('Failed to delete vehicle:', err);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-card border-border text-foreground max-w-[90vw] rounded-2xl sm:max-w-[380px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-foreground">Remove Vehicle?</AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            Are you sure you want to remove <span className="font-semibold text-foreground">{vehicle?.name}</span>? This action cannot be undone and all associated entries will remain.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-2">
          <AlertDialogCancel
            className="flex-1 border-border text-foreground hover:bg-secondary"
            disabled={deleteVehicle.isPending}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90"
            onClick={handleConfirm}
            disabled={deleteVehicle.isPending}
          >
            {deleteVehicle.isPending ? (
              <><Loader2 size={14} className="animate-spin mr-1" />Removing...</>
            ) : 'Remove'}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteConfirmDialog;

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAddVehicle, useUpdateVehicle } from '@/hooks/useQueries';
import type { Vehicle } from '../backend';
import { VEHICLE_TYPES } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface VehicleFormProps {
  vehicle?: Vehicle | null;
  onSuccess: () => void;
  onCancel: () => void;
}

const VehicleForm: React.FC<VehicleFormProps> = ({ vehicle, onSuccess, onCancel }) => {
  const [name, setName] = useState(vehicle?.name ?? '');
  const [vehicleType, setVehicleType] = useState(vehicle?.vehicleType ?? '');
  const [registrationNumber, setRegistrationNumber] = useState(vehicle?.registrationNumber ?? '');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addVehicle = useAddVehicle();
  const updateVehicle = useUpdateVehicle();

  const isEditing = !!vehicle;
  const isPending = addVehicle.isPending || updateVehicle.isPending;

  useEffect(() => {
    if (vehicle) {
      setName(vehicle.name);
      setVehicleType(vehicle.vehicleType);
      setRegistrationNumber(vehicle.registrationNumber);
    }
  }, [vehicle]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Vehicle name is required';
    if (!vehicleType) newErrors.vehicleType = 'Vehicle type is required';
    if (!registrationNumber.trim()) newErrors.registrationNumber = 'Registration number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      if (isEditing && vehicle) {
        await updateVehicle.mutateAsync({
          id: vehicle.id,
          name: name.trim(),
          vehicleType,
          registrationNumber: registrationNumber.trim(),
          isActive: vehicle.isActive,
        });
      } else {
        await addVehicle.mutateAsync({
          name: name.trim(),
          vehicleType,
          registrationNumber: registrationNumber.trim(),
        });
      }
      onSuccess();
    } catch (err) {
      console.error('Failed to save vehicle:', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="vehicle-name" className="text-sm font-medium text-foreground">
          Vehicle Name
        </Label>
        <Input
          id="vehicle-name"
          placeholder="e.g. City Express 01"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-11"
        />
        {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="vehicle-type" className="text-sm font-medium text-foreground">
          Vehicle Type
        </Label>
        <Select value={vehicleType} onValueChange={setVehicleType}>
          <SelectTrigger id="vehicle-type" className="bg-secondary border-border text-foreground h-11">
            <SelectValue placeholder="Select type..." />
          </SelectTrigger>
          <SelectContent className="bg-popover border-border">
            {VEHICLE_TYPES.map((type) => (
              <SelectItem key={type} value={type} className="capitalize text-foreground">
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.vehicleType && <p className="text-xs text-destructive">{errors.vehicleType}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reg-number" className="text-sm font-medium text-foreground">
          Registration Number
        </Label>
        <Input
          id="reg-number"
          placeholder="e.g. ABC-1234"
          value={registrationNumber}
          onChange={(e) => setRegistrationNumber(e.target.value)}
          className="bg-secondary border-border text-foreground placeholder:text-muted-foreground h-11"
        />
        {errors.registrationNumber && <p className="text-xs text-destructive">{errors.registrationNumber}</p>}
      </div>

      {(addVehicle.isError || updateVehicle.isError) && (
        <p className="text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2">
          Failed to save vehicle. Please try again.
        </p>
      )}

      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          className="flex-1 h-11 border-border text-foreground hover:bg-secondary"
          onClick={onCancel}
          disabled={isPending}
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 h-11 bg-primary text-primary-foreground font-semibold hover:bg-primary/90"
          disabled={isPending}
        >
          {isPending ? (
            <><Loader2 size={16} className="animate-spin mr-2" />{isEditing ? 'Saving...' : 'Adding...'}</>
          ) : (
            isEditing ? 'Save Changes' : 'Add Vehicle'
          )}
        </Button>
      </div>
    </form>
  );
};

export default VehicleForm;

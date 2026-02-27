import React from 'react';
import { Pencil, PowerOff, Bus, Truck, Car, TruckIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Vehicle } from '../backend';
import { cn } from '@/lib/utils';

interface VehicleCardProps {
  vehicle: Vehicle;
  onEdit: (vehicle: Vehicle) => void;
  onDeactivate: (vehicle: Vehicle) => void;
}

const vehicleTypeIcon: Record<string, React.ReactNode> = {
  bus: <Bus size={18} />,
  minibus: <Bus size={18} />,
  van: <Car size={18} />,
  truck: <Truck size={18} />,
  coach: <TruckIcon size={18} />,
};

const vehicleTypeColor: Record<string, string> = {
  bus: 'bg-blue-500/15 text-blue-400',
  minibus: 'bg-purple-500/15 text-purple-400',
  van: 'bg-green-500/15 text-green-400',
  truck: 'bg-orange-500/15 text-orange-400',
  coach: 'bg-amber-500/15 text-amber-400',
};

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicle, onEdit, onDeactivate }) => {
  const typeKey = vehicle.vehicleType.toLowerCase();
  const icon = vehicleTypeIcon[typeKey] ?? <Bus size={18} />;
  const colorClass = vehicleTypeColor[typeKey] ?? 'bg-muted text-muted-foreground';

  return (
    <div className="bg-card border border-border rounded-xl p-4 shadow-card animate-fade-in">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className={cn('flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0', colorClass)}>
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-semibold text-base text-foreground truncate">{vehicle.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{vehicle.registrationNumber}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-primary hover:bg-primary/10"
            onClick={() => onEdit(vehicle)}
          >
            <Pencil size={15} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => onDeactivate(vehicle)}
          >
            <PowerOff size={15} />
          </Button>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <Badge variant="outline" className={cn('text-[10px] px-2 py-0.5 border-0 font-medium capitalize', colorClass)}>
          {vehicle.vehicleType}
        </Badge>
        <Badge variant="outline" className="text-[10px] px-2 py-0.5 text-green-400 border-green-400/30 bg-green-400/10">
          Active
        </Badge>
      </div>
    </div>
  );
};

export default VehicleCard;

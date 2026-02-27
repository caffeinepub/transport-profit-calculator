import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DateNavigatorProps {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  disableNext?: boolean;
}

const DateNavigator: React.FC<DateNavigatorProps> = ({ label, onPrev, onNext, disableNext }) => {
  return (
    <div className="flex items-center justify-between bg-secondary rounded-xl px-2 py-1">
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-muted"
        onClick={onPrev}
      >
        <ChevronLeft size={18} />
      </Button>
      <span className="font-display font-semibold text-sm text-foreground text-center flex-1 px-2">
        {label}
      </span>
      <Button
        variant="ghost"
        size="icon"
        className="h-9 w-9 text-muted-foreground hover:text-foreground hover:bg-muted"
        onClick={onNext}
        disabled={disableNext}
      >
        <ChevronRight size={18} />
      </Button>
    </div>
  );
};

export default DateNavigator;

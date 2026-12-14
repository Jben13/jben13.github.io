
import { celestialDivider } from '@/assets';
import { cn } from '@/lib/utils';

interface CelestialDividerProps {
  className?: string;
}

export function CelestialDivider({
  className,
}: CelestialDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none flex w-full justify-center',
        className,
      )}
    >
      <img
        src={celestialDivider}
        alt=""
        draggable={false}
        className="h-auto w-full max-w-7xl select-none"
      />
    </div>
  );
}


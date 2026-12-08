
import { wisteriaLeft, wisteriaRight } from '@/assets';
import { cn } from '@/lib/utils';

interface WisteriaProps {
  side?: 'left' | 'right';
  className?: string;
}

export function Wisteria({
  side = 'left',
  className,
}: WisteriaProps) {
  return (
    <img
      src={side === 'left' ? wisteriaLeft : wisteriaRight}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={cn(
        'pointer-events-none absolute top-0 select-none',
        'h-auto w-24 sm:w-36 lg:w-48',
        side === 'left' ? 'left-0' : 'right-0',
        className,
      )}
    />
  );
}

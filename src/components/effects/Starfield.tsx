
import { cn } from '@/lib/utils';

interface StarfieldProps {
  className?: string;
  density?: number;
}

export function Starfield({
  className,
  density = 60,
}: StarfieldProps) {
  const stars = Array.from({ length: density }, (_, index) => ({
    x: (index * 73.39) % 100,
    y: (index * 37.87) % 100,
    size: index % 9 === 0 ? 3 : index % 3 === 0 ? 2 : 1,
    delay: (index * 0.17) % 5,
    duration: 2 + (index % 5),
  }));

  return (
    <div
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 overflow-hidden',
        className,
      )}
    >
      <div className="starfield-glow absolute inset-0" />

      {stars.map((star, index) => (
        <span
          key={index}
          className="starfield-particle absolute rounded-full"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
            animationDelay: `${star.delay}s`,
            animationDuration: `${star.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

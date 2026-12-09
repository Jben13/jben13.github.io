import { useId, type SVGProps } from 'react';

import styles from './celestialStar.module.css';

interface CelestialStarProps
  extends SVGProps<SVGSVGElement> {
  size?: number;
  glow?: boolean;
}

export function CelestialStar({
  size = 24,
  glow = true,
  className,
  ...props
}: CelestialStarProps) {
  const gradientId = useId();

  return (
    <svg
      {...props}
      width={size}
      height={size}
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={[
        styles.star,
        glow && styles.glow,
        className,
      ].filter(Boolean).join(' ')}
    >
      <defs>
        <radialGradient
          id={gradientId}
          cx="50%"
          cy="50%"
          r="50%"
        >
          <stop
            offset="0%"
            stopColor="var(--star-core, #ffffff)"
          />
          <stop
            offset="10%"
            stopColor="var(--star-core, #ffffff)"
          />
          <stop
            offset="55%"
            stopColor="var(--star-color, #a78bfa)"
          />
          <stop
            offset="100%"
            stopColor="var(--star-edge, #7c3aed)"
          />
        </radialGradient>
      </defs>

      <path
        fill={`url(#${gradientId})`}
        d="
          M16 1
          Q19 13 31 16
          Q19 19 16 31
          Q13 19 1 16
          Q13 13 16 1
          Z
        "
      />
    </svg>
  );
}
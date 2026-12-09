import { useId } from 'react';

import styles from './celestialTrail.module.css';

const PARTICLE_COUNT = 80;

const PARTICLES = Array.from(
  { length: PARTICLE_COUNT },
  (_, index) => ({
    x: 20 + Math.sin(index * 19.13) *
      (3 + (index % 10)),
    y: (index * 31.73) % 200,
    radius: index % 7 === 0 ? 1 : 0.45,
    opacity: 0.2 + (index % 7) * 0.1,
  }),
);

const STARS = [
  { x: 17, y: 22, size: 3 },
  { x: 24, y: 48, size: 2 },
  { x: 19, y: 76, size: 3.5 },
  { x: 26, y: 112, size: 2 },
  { x: 15, y: 145, size: 3 },
  { x: 22, y: 178, size: 2.5 },
];

export function CelestialTrail() {
  const id = useId();
  const gradientId = `${id}-gradient`;

  return (
    <svg
      className={styles.celestialTrail}
      viewBox="0 0 40 200"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="0%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#c4a5ff" />
          <stop offset="25%" stopColor="#7952ce" />
          <stop offset="50%" stopColor="#b794ff" />
          <stop offset="75%" stopColor="#7952ce" />
          <stop offset="100%" stopColor="#c4a5ff" />
        </linearGradient>
      </defs>

      {/* Soft outer aura */}
      <path
        d="M20 0 V200"
        className={styles.trailAura}
      />

      {/* Main celestial line */}
      <path
        d="M20 0 V200"
        stroke={`url(#${gradientId})`}
        className={styles.trailLine}
        vectorEffect="non-scaling-stroke"
      />

      {/* Stardust particles */}
      <g className={styles.trailParticles}>
        {PARTICLES.map((particle, index) => (
          <circle
            key={index}
            cx={particle.x}
            cy={particle.y}
            r={particle.radius}
            opacity={particle.opacity}
          />
        ))}
      </g>

      {/* Small celestial stars */}
      <g className={styles.trailStars}>
        {STARS.map(({ x, y, size }, index) => (
          <path
            key={index}
            transform={
              `translate(${x} ${y}) scale(${size / 4})`
            }
            d="
              M0 -4
              Q0.8 -0.8 4 0
              Q0.8 0.8 0 4
              Q-0.8 0.8 -4 0
              Q-0.8 -0.8 0 -4
              Z
            "
          />
        ))}
      </g>
    </svg>
  );
}
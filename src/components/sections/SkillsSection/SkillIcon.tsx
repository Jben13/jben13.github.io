
import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';

import styles from './skillIcon.module.css';

interface SkillIconProps {
  icon: LucideIcon;
  color: string;
  size?: number;
  className?: string;
}

const CENTER = 80;
const RADIUS = 54;

const PARTICLES = Array.from({ length: 95 }, (_, index) => {
  const angle = index * 2.39996;
  const radius = RADIUS + Math.sin(index * 17.3) * 8;

  return {
    x: CENTER + Math.cos(angle) * radius,
    y: CENTER + Math.sin(angle) * radius,
    size: index % 9 === 0
      ? 1.25
      : 0.35 + (index % 4) * 0.15,
    opacity: 0.3 + (index % 6) * 0.12,
  };
});

const STARS = [
  { angle: 0.35, radius: 54, size: 4 },
  { angle: 1.5, radius: 57, size: 3 },
  { angle: 2.5, radius: 54, size: 5 },
  { angle: 3.7, radius: 55, size: 3 },
  { angle: 4.5, radius: 54, size: 6 },
  { angle: 5.6, radius: 55, size: 3.5 },
];

const STAR_PATH = `
  M 0 -7
  Q 1 -1 7 0
  Q 1 1 0 7
  Q -1 1 -7 0
  Q -1 -1 0 -7
  Z
`;

export function SkillIcon({
  icon: Icon,
  color,
  size = 96,
  className,
}: SkillIconProps) {
  const customStyles = {
    '--celestial-color': color,
    '--celestial-size': `${size}px`,
  } as CSSProperties;

  return (
    <div
      className={[styles.container, className]
        .filter(Boolean)
        .join(' ')}
      style={customStyles}
      aria-hidden="true"
    >
      <span className={styles.halo} />

      <svg
        className={styles.celestialRing}
        viewBox="0 0 160 160"
        fill="none"
        focusable="false"
      >
        {/* Soft illuminated ring */}
        <circle
          className={styles.ringGlow}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
        />

        {/* Primary circular outline */}
        <circle
          className={styles.primaryRing}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
        />

        {/* Delicate outer ring */}
        <circle
          className={styles.secondaryRing}
          cx={CENTER}
          cy={CENTER}
          r={RADIUS + 4}
        />

        {/* Stardust particles */}
        <g className={styles.particles}>
          {PARTICLES.map((particle, index) => (
            <circle
              key={index}
              cx={particle.x}
              cy={particle.y}
              r={particle.size}
              opacity={particle.opacity}
            />
          ))}
        </g>

        {/* Glowing celestial stars */}
        {STARS.map((star, index) => {
          const x =
            CENTER + Math.cos(star.angle) * star.radius;

          const y =
            CENTER + Math.sin(star.angle) * star.radius;

          return (
            <g
              key={index}
              transform={`translate(${x} ${y}) scale(${star.size / 5})`}
            >
              <path
                d={STAR_PATH}
                className={styles.star}
                style={{
                  animationDelay: `${index * -0.65}s`,
                }}
              />
            </g>
          );
        })}
      </svg>

      <Icon
        className={styles.icon}
        strokeWidth={1.6}
      />
    </div>
  );
}

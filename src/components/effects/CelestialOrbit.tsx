import { useId } from 'react';

interface CelestialOrbitProps {
  className?: string;
  variant?: 'illustration' | 'headline';
}

const ORBIT_CONFIG = {
  headline: {
    width: 800,
    height: 240,
    cx: 400,
    cy: 120,
    rx: 365,
    ry: 94,
    rotation: -7,
    particleCount: 260,
    particleSpread: 9,
  },
  illustration: {
    width: 800,
    height: 400,
    cx: 400,
    cy: 200,
    rx: 350,
    ry: 110,
    rotation: -12,
    particleCount: 320,
    particleSpread: 12,
  },
} as const;

const STAR_PATH = `
  M0 -5
  Q1 -1 5 0
  Q1 1 0 5
  Q-1 1 -5 0
  Q-1 -1 0 -5
  Z
`;

const STARS = [
  { angle: 12, size: 0.65 },
  { angle: 38, size: 0.45 },
  { angle: 65, size: 1.1 },
  { angle: 92, size: 0.5 },
  { angle: 125, size: 0.75 },
  { angle: 155, size: 0.45 },
  { angle: 178, size: 1.4 },
  { angle: 205, size: 0.5 },
  { angle: 232, size: 0.8 },
  { angle: 265, size: 1.1 },
  { angle: 290, size: 0.45 },
  { angle: 325, size: 0.7 },
  { angle: 350, size: 1.3 },
];

const toRadians = (degrees: number) =>
  (degrees * Math.PI) / 180;

function getOrbitPoint(
  angle: number,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  offset = 0,
) {
  const radians = toRadians(angle);

  const cos = Math.cos(radians);
  const sin = Math.sin(radians);

  // Calculate the normal to the ellipse.
  const normalX = cos / rx;
  const normalY = sin / ry;

  const length = Math.hypot(normalX, normalY);

  return {
    x: cx + rx * cos + (normalX / length) * offset,
    y: cy + ry * sin + (normalY / length) * offset,
  };
}

function createParticles(
  config: (typeof ORBIT_CONFIG)[keyof typeof ORBIT_CONFIG],
) {
  return Array.from(
    { length: config.particleCount },
    (_, index) => {
      const angle = (index * 137.508) % 360;

      const offset =
        Math.sin(index * 19.13) *
        config.particleSpread *
        (0.3 + (index % 7) / 7);

      const point = getOrbitPoint(
        angle,
        config.cx,
        config.cy,
        config.rx,
        config.ry,
        offset,
      );

      return {
        ...point,
        radius:
          index % 13 === 0
            ? 1.2
            : 0.35 + (index % 4) * 0.18,
        opacity: 0.15 + (index % 8) * 0.1,
        bright: index % 5 === 0,
      };
    },
  );
}

const PARTICLES = {
  headline: createParticles(ORBIT_CONFIG.headline),
  illustration: createParticles(ORBIT_CONFIG.illustration),
};

export function CelestialOrbit({
  className,
  variant = 'illustration',
}: CelestialOrbitProps) {
  const id = useId();

  const gradientId = `${id}-gradient`;
  const glowId = `${id}-glow`;
  const starGlowId = `${id}-star-glow`;
  const starGradientId = `${id}-star-gradient`;

  const config = ORBIT_CONFIG[variant];

  const {
    width,
    height,
    cx,
    cy,
    rx,
    ry,
    rotation,
  } = config;

  return (
    <svg
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio={
        variant === 'headline'
          ? 'none'
          : 'xMidYMid meet'
      }
      fill="none"
      aria-hidden="true"
      focusable="false"
      overflow="visible"
    >
      <defs>
        {/* Main orbit gradient */}
        <linearGradient
          id={gradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop
            offset="0%"
            stopColor="var(--orbit-color, #9870ff)"
            stopOpacity="0.4"
          />

          <stop
            offset="25%"
            stopColor="var(--orbit-highlight, #d8c4ff)"
          />

          <stop
            offset="50%"
            stopColor="var(--orbit-color, #9870ff)"
            stopOpacity="0.65"
          />

          <stop
            offset="75%"
            stopColor="var(--orbit-highlight, #d8c4ff)"
          />

          <stop
            offset="100%"
            stopColor="var(--orbit-color, #9870ff)"
            stopOpacity="0.4"
          />
        </linearGradient>

        {/* Ambient ring glow */}
        <filter
          id={glowId}
          x="-50%"
          y="-100%"
          width="200%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="4" />
        </filter>

        {/* Controlled star glow */}
        <filter
          id={starGlowId}
          x="-200%"
          y="-200%"
          width="500%"
          height="500%"
        >
          <feGaussianBlur
            in="SourceGraphic"
            stdDeviation="1.8"
            result="blur"
          />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Bright center with violet tips */}
        <radialGradient id={starGradientId}>
          <stop
            offset="0%"
            stopColor="#ffffff"
          />

          <stop
            offset="10%"
            stopColor="#ffffff"
          />

          <stop
            offset="40%"
            stopColor="var(--orbit-highlight, #d8c4ff)"
          />

          <stop
            offset="100%"
            stopColor="var(--orbit-color, #9870ff)"
          />
        </radialGradient>
      </defs>

      <g transform={`rotate(${rotation} ${cx} ${cy})`}>
        {/* Soft surrounding aura */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          stroke="var(--orbit-glow, #8b5cf6)"
          strokeWidth="12"
          opacity="0.22"
          filter={`url(#${glowId})`}
        />

        {/* Concentrated ring glow */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          stroke="var(--orbit-color, #9870ff)"
          strokeWidth="5"
          opacity="0.5"
          filter={`url(#${glowId})`}
        />

        {/* Crisp main orbit */}
        <ellipse
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          stroke={`url(#${gradientId})`}
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />

        {/* Tiny stardust particles */}
        <g>
          {PARTICLES[variant].map((particle, index) => (
            <circle
              key={index}
              cx={particle.x}
              cy={particle.y}
              r={particle.radius}
              opacity={particle.opacity}
              fill={
                particle.bright
                  ? 'var(--orbit-highlight, #d8c4ff)'
                  : 'var(--orbit-particle, #b794ff)'
              }
            />
          ))}
        </g>

        {/* Celestial stars */}
        {STARS.map(({ angle, size }) => {
          const point = getOrbitPoint(
            angle,
            cx,
            cy,
            rx,
            ry,
          );

          return (
            <g
              key={angle}
              transform={`
                translate(${point.x} ${point.y})
                scale(${size})
              `}
            >
              {/* Glow behind the star */}
              <path
                d={STAR_PATH}
                fill="var(--orbit-highlight, #d8c4ff)"
                filter={`url(#${starGlowId})`}
                opacity="0.8"
              />

              {/* Sharp foreground star */}
              <path
                d={STAR_PATH}
                fill={`url(#${starGradientId})`}
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
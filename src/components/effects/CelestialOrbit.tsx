
import { useId } from 'react';

interface CelestialOrbitProps {
  className?: string;
  variant?: 'illustration' | 'headline';
}

export function CelestialOrbit({
  className,
  variant = 'illustration',
}: CelestialOrbitProps) {
  const id = useId();
  const gradientId = `${id}-gradient`;
  const highlightId = `${id}-highlight`;
  const glowId = `${id}-glow`;
  const starGlowId = `${id}-star-glow`;

  /* =========================================
     Headline Orbit
     ========================================= */

  if (variant === 'headline') {
    return (
      <svg
        className={className}
        viewBox="0 0 800 240"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0%"
            y1="0%"
            x2="0%"
            y2="100%"
          >
            <stop
              offset="0%"
              stopColor="#C084FC"
              stopOpacity="0.5"
            />
            <stop
              offset="40%"
              stopColor="#A78BFA"
              stopOpacity="0.3"
            />
            <stop
              offset="75%"
              stopColor="#C084FC"
              stopOpacity="0.8"
            />
            <stop
              offset="100%"
              stopColor="#E9D5FF"
            />
          </linearGradient>

          <linearGradient
            id={highlightId}
            gradientUnits="userSpaceOnUse"
            x1="35"
            y1="120"
            x2="765"
            y2="120"
          >
            <stop
              offset="0%"
              stopColor="#C084FC"
              stopOpacity="0"
            />
            <stop
              offset="25%"
              stopColor="#C084FC"
              stopOpacity="0.7"
            />
            <stop
              offset="50%"
              stopColor="#F3E8FF"
            />
            <stop
              offset="75%"
              stopColor="#C084FC"
              stopOpacity="0.7"
            />
            <stop
              offset="100%"
              stopColor="#C084FC"
              stopOpacity="0"
            />
          </linearGradient>

          <filter
            id={glowId}
            x="-30%"
            y="-50%"
            width="160%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="4" />
          </filter>
          <filter
            id={starGlowId}
            x="-150%"
            y="-150%"
            width="400%"
            height="400%"
          >
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="6"
              result="outerGlow"
            />

            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation="2"
              result="innerGlow"
            />

            <feMerge>
              <feMergeNode in="outerGlow" />
              <feMergeNode in="innerGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="rotate(-7 400 120)">
          {/* Ambient orbit glow */}
          <ellipse
            cx="400"
            cy="120"
            rx="365"
            ry="94"
            stroke={`url(#${gradientId})`}
            strokeWidth="7"
            opacity="0.45"
            filter={`url(#${glowId})`}
          />

          {/* Continuous orbit */}
          <ellipse
            cx="400"
            cy="120"
            rx="365"
            ry="94"
            stroke={`url(#${gradientId})`}
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />

          {/* Lower arc glow */}
          <path
            d="M35 120 A365 94 0 0 0 765 120"
            stroke={`url(#${highlightId})`}
            strokeWidth="8"
            opacity="0.5"
            filter={`url(#${glowId})`}
          />

          {/* Lower arc highlight */}
          <path
            d="M35 120 A365 94 0 0 0 765 120"
            stroke={`url(#${highlightId})`}
            strokeWidth="3.5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />

          {/* Celestial stars */}
          <g fill="#D8B4FE" filter={`url(#${starGlowId})`}>
            {/* Lower-left star */}
            <path
              transform="translate(84 167)"
              d="M0 -15
                 Q3 -3 15 0
                 Q3 3 0 15
                 Q-3 3 -15 0
                 Q-3 -3 0 -15Z"
            />

            {/* Upper-right star */}
            <path
              transform="translate(716 73)"
              d="M0 -13
                 Q3 -3 13 0
                 Q3 3 0 13
                 Q-3 3 -13 0
                 Q-3 -3 0 -13Z"
            />

            {/* Small lower-left sparkle */}
            <path
              transform="translate(190 197)"
              d="M0 -5
                 Q1 -1 5 0
                 Q1 1 0 5
                 Q-1 1 -5 0
                 Q-1 -1 0 -5Z"
              opacity="0.85"
            />

            {/* Small lower-right sparkle */}
            <path
              transform="translate(620 202)"
              d="M0 -4
                 Q1 -1 4 0
                 Q1 1 0 4
                 Q-1 1 -4 0
                 Q-1 -1 0 -4Z"
              opacity="0.65"
            />
          </g>
        </g>
      </svg>
    );
  }

  /* =========================================
     Illustration Orbit
     ========================================= */

  return (
    <svg
      className={className}
      viewBox="0 0 800 400"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId}>
          <stop
            offset="0%"
            stopColor="#8B5CF6"
            stopOpacity="0.1"
          />
          <stop
            offset="35%"
            stopColor="#C084FC"
          />
          <stop
            offset="70%"
            stopColor="#E9A8FF"
          />
          <stop
            offset="100%"
            stopColor="#8B5CF6"
            stopOpacity="0.2"
          />
        </linearGradient>

        <filter
          id={glowId}
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur
            stdDeviation="5"
            result="blur"
          />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g transform="rotate(-12 400 200)">
        <ellipse
          cx="400"
          cy="200"
          rx="350"
          ry="110"
          stroke={`url(#${gradientId})`}
          strokeWidth="2.5"
          filter={`url(#${glowId})`}
        />

        <ellipse
          cx="400"
          cy="200"
          rx="300"
          ry="80"
          stroke="#C084FC"
          strokeWidth="1"
          opacity="0.4"
        />
      </g>

      <g
        fill="#F5D0FE"
        filter={`url(#${glowId})`}
      >
        <path d="M80 260 Q82 270 94 272 Q82 274 80 286 Q78 274 66 272 Q78 270 80 260Z" />

        <path d="M725 110 Q728 123 741 126 Q728 129 725 142 Q722 129 709 126 Q722 123 725 110Z" />

        <path d="M580 50 Q582 57 590 59 Q582 61 580 68 Q578 61 570 59 Q578 57 580 50Z" />
      </g>
    </svg>
  );
}

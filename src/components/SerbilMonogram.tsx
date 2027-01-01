import { useId } from 'react';

export type MonogramVariant = 'mark' | 'seal' | 'arch' | 'ribbon';

interface SerbilMonogramProps {
  variant?: MonogramVariant;
  className?: string;
  color?: string;
  secondaryColor?: string;
  title?: string;
}

/**
 * Serbil Studio distinct faceted architectural double-S monogram emblem
 * harmonized with the generated signature emblem (serbil_distinct_monogram).
 */
export function SerbilMonogram({
  variant = 'mark',
  className = 'h-10 w-10',
  color = 'currentColor',
  secondaryColor,
  title = 'Serbil Studio Monogram',
}: SerbilMonogramProps) {
  const uid = useId().replace(/:/g, '');
  const accent = secondaryColor ?? color;

  // Distinct angular diamond-framed interlocking double-S emblem
  const facetedDoubleS = (
    <g fill="none" strokeLinejoin="miter" strokeLinecap="square">
      {/* Outer upper chevron */}
      <path d="M 28 33 L 50 13 L 72 33 L 72 45" stroke={accent} strokeWidth="3" />
      {/* Outer lower chevron */}
      <path d="M 72 67 L 50 87 L 28 67 L 28 55" stroke={accent} strokeWidth="3" />
      {/* Primary architectural diagonal S-ribbon */}
      <path
        d="M 65 36 L 50 23 L 34 36 L 66 64 L 50 77 L 35 64"
        stroke={color}
        strokeWidth="5.4"
      />
      {/* Counter-intersecting secondary hairline S */}
      <path
        d="M 64 31 L 50 19 L 36 31 L 36 39 L 64 61 L 64 69 L 50 81 L 36 69"
        stroke={accent}
        strokeWidth="1.5"
        opacity="0.9"
      />
      {/* Side chamfer notches */}
      <path d="M 28 45 L 22 40 L 22 54 L 30 60" stroke={accent} strokeWidth="2.2" opacity="0.85" />
      <path d="M 72 55 L 78 60 L 78 46 L 70 40" stroke={accent} strokeWidth="2.2" opacity="0.85" />
    </g>
  );

  if (variant === 'ribbon') {
    const gradId = `serbil-gold-${uid}`;
    return (
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <defs>
          <linearGradient id={gradId} x1="20" y1="12" x2="80" y2="88" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#EAD4A2" />
            <stop offset="50%" stopColor="#B9975B" />
            <stop offset="100%" stopColor="#8C6E3B" />
          </linearGradient>
        </defs>
        <polygon
          points="50,8 82,34 82,66 50,92 18,66 18,34"
          stroke={`url(#${gradId})`}
          strokeWidth="1.6"
          opacity="0.7"
        />
        <g transform="translate(8, 8) scale(0.84)">
          <path
            d="M 65 36 L 50 23 L 34 36 L 66 64 L 50 77 L 35 64"
            stroke={color}
            strokeWidth="7"
            strokeLinejoin="miter"
            strokeLinecap="square"
            opacity="0.9"
          />
          <path
            d="M 64 31 L 50 19 L 36 31 L 36 39 L 64 61 L 64 69 L 50 81 L 36 69"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinejoin="miter"
            strokeLinecap="square"
          />
        </g>
      </svg>
    );
  }

  if (variant === 'seal') {
    const topArcId = `serbil-top-${uid}`;
    const botArcId = `serbil-bot-${uid}`;
    return (
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <defs>
          <path id={topArcId} d="M 16 60 A 44 44 0 1 1 104 60" />
          <path id={botArcId} d="M 15 60 A 45 45 0 0 0 105 60" />
        </defs>
        <circle cx="60" cy="60" r="56" stroke={color} strokeWidth="0.95" opacity="0.65" />
        <circle cx="60" cy="60" r="52" stroke={accent} strokeWidth="0.55" opacity="0.45" />
        <text
          fill={color}
          fontFamily="Manrope, sans-serif"
          fontSize="6.4"
          fontWeight="500"
          letterSpacing="2.8"
          opacity="0.92"
        >
          <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
            SERBIL STUDIO
          </textPath>
        </text>
        <text
          fill={accent}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="5"
          letterSpacing="1.8"
          opacity="0.82"
        >
          <textPath href={`#${botArcId}`} startOffset="50%" textAnchor="middle">
            CLINICAL SKINCARE
          </textPath>
        </text>
        <g transform="translate(30, 30) scale(0.6)">{facetedDoubleS}</g>
      </svg>
    );
  }

  if (variant === 'arch') {
    return (
      <svg
        viewBox="0 0 120 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label={title}
      >
        <g transform="translate(31, 14) scale(0.58)">{facetedDoubleS}</g>
        <line x1="16" y1="84" x2="104" y2="84" stroke={accent} strokeWidth="0.85" opacity="0.65" />
        <text
          x="60"
          y="100"
          textAnchor="middle"
          fill={color}
          fontFamily="Tenor Sans, Manrope, sans-serif"
          fontSize="14.5"
          fontWeight="400"
          letterSpacing="3.8"
        >
          SERBIL
        </text>
        <text
          x="60"
          y="112"
          textAnchor="middle"
          fill={accent}
          fontFamily="Manrope, sans-serif"
          fontSize="6.4"
          fontWeight="400"
          letterSpacing="4.6"
          opacity="0.85"
        >
          STUDIO
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={title}
    >
      {facetedDoubleS}
    </svg>
  );
}

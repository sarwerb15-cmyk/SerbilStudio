import { useState } from 'react';
import { PRODUCTS, type Product } from '../data/catalog';
import { SerbilMonogram } from './SerbilMonogram';

interface ProductVisualProps {
  name: string;
  code: string;
  backdrop: string;
  image?: string;
  vesselType: Product['vesselType'];
  className?: string;
  imgClassName?: string;
  compact?: boolean;
  hideLabel?: boolean;
}

interface LabelPlacement {
  left: number;
  top: number;
  width: number;
  height: number;
  ink: string;
  accent: string;
  layout: 'vertical' | 'wide' | 'tall';
}

const LABEL_PLACEMENTS: Record<Product['vesselType'], LabelPlacement | null> = {
  // Exact blank cotton paper coordinates measured on 4:3 generated photographs
  pump: {
    left: 42.6,
    top: 52.6,
    width: 14.8,
    height: 23.2,
    ink: '#1A1A18',
    accent: '#8C6E3B',
    layout: 'vertical',
  },
  dropper: {
    left: 41.6,
    top: 50.8,
    width: 16.8,
    height: 24.4,
    ink: '#1A1A18',
    accent: '#7A6034',
    layout: 'vertical',
  },
  jar: {
    left: 37.6,
    top: 48.0,
    width: 24.6,
    height: 18.8,
    ink: '#1A1A18',
    accent: '#8C6E3B',
    layout: 'wide',
  },
  amber: {
    left: 43.1,
    top: 52.2,
    width: 13.8,
    height: 22.8,
    ink: '#221912',
    accent: '#7C582B',
    layout: 'vertical',
  },
  bottle: {
    left: 45.1,
    top: 47.4,
    width: 9.8,
    height: 27.0,
    ink: '#1A1A18',
    accent: '#7A6034',
    layout: 'tall',
  },
  vitc: {
    left: 43.2,
    top: 52.4,
    width: 13.6,
    height: 25.4,
    ink: '#181714',
    accent: '#8C6E3B',
    layout: 'vertical',
  },
  arbutin: {
    left: 43.5,
    top: 50.6,
    width: 12.8,
    height: 25.4,
    ink: '#181816',
    accent: '#8C6E3B',
    layout: 'vertical',
  },
  kojic: {
    left: 33.5,
    top: 46.4,
    width: 29.0,
    height: 24.4,
    ink: '#1A1A18',
    accent: '#8C6E3B',
    layout: 'wide',
  },
  toner: {
    left: 44.5,
    top: 37.2,
    width: 11.0,
    height: 41.2,
    ink: '#1E1A14',
    accent: '#7C5B2B',
    layout: 'tall',
  },
  eye: {
    left: 45.3,
    top: 52.2,
    width: 9.4,
    height: 19.8,
    ink: '#181816',
    accent: '#8C6E3B',
    layout: 'vertical',
  },
  tube: null,
  azelaic: null,
};

function FacetedSSGlyph({
  x,
  y,
  scale,
  ink,
  accent,
}: {
  x: number;
  y: number;
  scale: number;
  ink: string;
  accent: string;
}) {
  return (
    <g
      transform={`translate(${x}, ${y}) scale(${scale})`}
      fill="none"
      strokeLinejoin="miter"
      strokeLinecap="square"
    >
      <path d="M 28 33 L 50 13 L 72 33 L 72 45" stroke={accent} strokeWidth="3.2" />
      <path d="M 72 67 L 50 87 L 28 67 L 28 55" stroke={accent} strokeWidth="3.2" />
      <path d="M 65 36 L 50 23 L 34 36 L 66 64 L 50 77 L 35 64" stroke={ink} strokeWidth="5.8" />
      <path
        d="M 64 31 L 50 19 L 36 31 L 36 39 L 64 61 L 64 69 L 50 81 L 36 69"
        stroke={accent}
        strokeWidth="1.6"
        opacity="0.9"
      />
    </g>
  );
}

function PrintedBottleLabel({
  vesselType,
  product,
}: {
  vesselType: Product['vesselType'];
  product: Product;
}) {
  const placement = LABEL_PLACEMENTS[vesselType];
  if (!placement) return null;

  const { left, top, width, height, ink, accent, layout } = placement;
  const line1 = product.packaging.labelLines[0] ?? product.name.toUpperCase();
  const line2 = product.packaging.labelLines[1] ?? '';
  const line3 = product.packaging.labelLines[2] ?? '';

  if (layout === 'wide') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute mix-blend-multiply"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${width}%`,
          height: `${height}%`,
        }}
      >
        <svg viewBox="0 0 180 100" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="8"
            y="8"
            width="164"
            height="84"
            fill="none"
            stroke={ink}
            strokeWidth="0.8"
            opacity="0.28"
          />
          <FacetedSSGlyph x={76} y={13} scale={0.28} ink={ink} accent={accent} />
          <text
            x="90"
            y="51"
            textAnchor="middle"
            fill={ink}
            fontFamily="Tenor Sans, Manrope, sans-serif"
            fontSize="14.2"
            fontWeight="400"
            letterSpacing="3.4"
          >
            SERBIL STUDIO
          </text>
          <line x1="36" y1="57" x2="144" y2="57" stroke={accent} strokeWidth="0.7" opacity="0.45" />
          <text
            x="90"
            y="70"
            textAnchor="middle"
            fill={ink}
            fontFamily="Manrope, sans-serif"
            fontSize="8.4"
            fontWeight="500"
            letterSpacing="1.6"
          >
            {line1} {line2}
          </text>
          <text
            x="90"
            y="83"
            textAnchor="middle"
            fill={accent}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="6.4"
            letterSpacing="1"
          >
            {product.code.toUpperCase()} · {product.volume.toUpperCase()}
          </text>
        </svg>
      </div>
    );
  }

  if (layout === 'tall') {
    const tallLines =
      product.packaging.labelLines.length >= 3
        ? product.packaging.labelLines.slice(0, 3)
        : [line1, line2, 'ESSENCE'].filter(Boolean);

    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute mix-blend-multiply"
        style={{
          left: `${left}%`,
          top: `${top}%`,
          width: `${width}%`,
          height: `${height}%`,
        }}
      >
        <svg viewBox="0 0 88 184" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <rect
            x="6"
            y="7"
            width="76"
            height="170"
            fill="none"
            stroke={ink}
            strokeWidth="0.75"
            opacity="0.28"
          />
          <FacetedSSGlyph x={27} y={19} scale={0.34} ink={ink} accent={accent} />
          <text
            x="44"
            y="70"
            textAnchor="middle"
            fill={ink}
            fontFamily="Tenor Sans, Manrope, sans-serif"
            fontSize="13.5"
            fontWeight="400"
            letterSpacing="2.6"
          >
            SERBIL
          </text>
          <text
            x="44"
            y="80"
            textAnchor="middle"
            fill={accent}
            fontFamily="Manrope, sans-serif"
            fontSize="5.8"
            fontWeight="400"
            letterSpacing="2.8"
          >
            STUDIO
          </text>
          <line x1="20" y1="90" x2="68" y2="90" stroke={accent} strokeWidth="0.7" opacity="0.45" />
          {tallLines.map((ln, idx) => (
            <text
              key={`${ln}-${idx}`}
              x="44"
              y={108 + idx * 11}
              textAnchor="middle"
              fill={ink}
              fontFamily="Manrope, sans-serif"
              fontSize="7.2"
              fontWeight="500"
              letterSpacing="1.1"
            >
              {ln}
            </text>
          ))}
          <line x1="26" y1="142" x2="62" y2="142" stroke={accent} strokeWidth="0.6" opacity="0.35" />
          <text
            x="44"
            y="156"
            textAnchor="middle"
            fill={accent}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="6.4"
            letterSpacing="0.8"
          >
            {product.code.toUpperCase()}
          </text>
          <text
            x="44"
            y="167"
            textAnchor="middle"
            fill={ink}
            fontFamily="IBM Plex Mono, monospace"
            fontSize="6.1"
            opacity="0.8"
          >
            {product.volume.toUpperCase()}
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute mix-blend-multiply"
      style={{
        left: `${left}%`,
        top: `${top}%`,
        width: `${width}%`,
        height: `${height}%`,
      }}
    >
      <svg viewBox="0 0 112 132" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <rect
          x="7"
          y="7"
          width="98"
          height="118"
          fill="none"
          stroke={ink}
          strokeWidth="0.8"
          opacity="0.28"
        />
        <FacetedSSGlyph x={39} y={13} scale={0.34} ink={ink} accent={accent} />
        <text
          x="56"
          y="60"
          textAnchor="middle"
          fill={ink}
          fontFamily="Tenor Sans, Manrope, sans-serif"
          fontSize="14.5"
          fontWeight="400"
          letterSpacing="2.8"
        >
          SERBIL
        </text>
        <text
          x="56"
          y="70"
          textAnchor="middle"
          fill={accent}
          fontFamily="Manrope, sans-serif"
          fontSize="5.6"
          fontWeight="400"
          letterSpacing="2.8"
        >
          STUDIO
        </text>
        <line x1="22" y1="77" x2="90" y2="77" stroke={accent} strokeWidth="0.7" opacity="0.45" />
        <text
          x="56"
          y="91"
          textAnchor="middle"
          fill={ink}
          fontFamily="Manrope, sans-serif"
          fontSize={line1.length > 12 ? '6.6' : '7.8'}
          fontWeight="500"
          letterSpacing="1.2"
        >
          {line1}
        </text>
        {line2 && (
          <text
            x="56"
            y="102"
            textAnchor="middle"
            fill={ink}
            fontFamily="Manrope, sans-serif"
            fontSize={line2.length > 12 ? '6.4' : '7.4'}
            fontWeight="500"
            letterSpacing="1.2"
          >
            {line2}
          </text>
        )}
        {line3 && (
          <text
            x="56"
            y="110"
            textAnchor="middle"
            fill={ink}
            fontFamily="Manrope, sans-serif"
            fontSize="6.1"
            fontWeight="500"
            letterSpacing="1"
          >
            {line3}
          </text>
        )}
        <text
          x="56"
          y="117"
          textAnchor="middle"
          fill={accent}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="5.8"
          letterSpacing="0.8"
        >
          {product.code.toUpperCase()} · {product.volume.toUpperCase()}
        </text>
      </svg>
    </div>
  );
}

function AluminumTubeIllustration({
  code,
  name,
  line1,
  line2,
  volume,
  tone,
  compact,
}: {
  code: string;
  name: string;
  line1: string;
  line2: string;
  volume: string;
  tone: 'mist' | 'champagne';
  compact?: boolean;
}) {
  const gradId = tone === 'champagne' ? 'serbil-tube-gold' : 'serbil-tube-body';
  const crimpId = tone === 'champagne' ? 'serbil-crimp-gold' : 'serbil-tube-crimp';
  const bg =
    tone === 'champagne'
      ? 'radial-gradient(circle at 52% 28%, #f4efe4 0%, #e5dccb 58%, #d6cbb5 100%)'
      : 'radial-gradient(circle at 52% 28%, #f4f2ee 0%, #e4e1db 58%, #d6d3cc 100%)';

  const bodyStops =
    tone === 'champagne'
      ? ['#fbf8f1', '#e6dac3', '#c8b898']
      : ['#faf9f6', '#e5e3dd', '#c8c5bd'];
  const crimpStops =
    tone === 'champagne'
      ? ['#d4c5a8', '#f2ead9', '#bda988']
      : ['#d1cec7', '#f1efea', '#bcb9b2'];

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden ${
        compact ? 'p-1.5' : 'p-6'
      }`}
      style={{ background: bg }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[12%] left-[12%] right-[12%] h-5 rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(20,20,19,0.16), transparent 72%)',
        }}
      />
      <svg
        viewBox="0 0 180 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`relative z-10 h-full max-h-full w-auto ${
          compact ? '' : 'drop-shadow-[0_14px_20px_rgba(20,20,19,0.14)]'
        }`}
        role="img"
        aria-label={name}
      >
        <defs>
          <linearGradient id={gradId} x1="40" y1="28" x2="142" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={bodyStops[0]} />
            <stop offset="52%" stopColor={bodyStops[1]} />
            <stop offset="100%" stopColor={bodyStops[2]} />
          </linearGradient>
          <linearGradient id={crimpId} x1="42" y1="24" x2="138" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={crimpStops[0]} />
            <stop offset="50%" stopColor={crimpStops[1]} />
            <stop offset="100%" stopColor={crimpStops[2]} />
          </linearGradient>
        </defs>
        <rect
          x="40"
          y="20"
          width="100"
          height="12"
          rx="1.5"
          fill={`url(#${crimpId})`}
          stroke="rgba(23,23,21,0.18)"
          strokeWidth="0.8"
        />
        <line x1="42" y1="25" x2="138" y2="25" stroke="rgba(23,23,21,0.14)" strokeWidth="0.7" />
        <line x1="42" y1="29" x2="138" y2="29" stroke="rgba(23,23,21,0.12)" strokeWidth="0.7" />
        <path
          d="M40 32H140L121 200H59L40 32Z"
          fill={`url(#${gradId})`}
          stroke="rgba(23,23,21,0.18)"
          strokeWidth="0.9"
        />
        <path d="M54 38H67L72 192H63L54 38Z" fill="#ffffff" opacity="0.34" />
        <rect
          x="56"
          y="60"
          width="68"
          height="112"
          rx="1.5"
          fill="#faf9f6"
          fillOpacity="0.95"
          stroke="rgba(23,23,21,0.18)"
          strokeWidth="0.7"
        />
        <rect
          x="59"
          y="63"
          width="62"
          height="106"
          fill="none"
          stroke="rgba(185,151,91,0.5)"
          strokeWidth="0.55"
        />
        <FacetedSSGlyph x={76} y={69} scale={0.28} ink="#171715" accent="#8C6E3B" />
        <text
          x="90"
          y="109"
          textAnchor="middle"
          fontFamily="Tenor Sans, Manrope, sans-serif"
          fontSize="12.5"
          fontWeight="400"
          letterSpacing="2.8"
          fill="#171715"
        >
          SERBIL
        </text>
        <text
          x="90"
          y="117"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontSize="4.9"
          letterSpacing="2.4"
          fill="#8C6E3B"
        >
          STUDIO
        </text>
        <line x1="68" y1="123" x2="112" y2="123" stroke="rgba(185,151,91,0.5)" strokeWidth="0.65" />
        <text
          x="90"
          y="136"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontSize="5.8"
          fontWeight="500"
          letterSpacing="1"
          fill="#171715"
        >
          {line1}
        </text>
        <text
          x="90"
          y="145"
          textAnchor="middle"
          fontFamily="Manrope, sans-serif"
          fontSize="5.5"
          fontWeight="500"
          letterSpacing="1"
          fill="#171715"
        >
          {line2}
        </text>
        <text
          x="90"
          y="160"
          textAnchor="middle"
          fontFamily="IBM Plex Mono, monospace"
          fontSize="5.1"
          fill="#8C6E3B"
        >
          {code.toUpperCase()} · {volume.toUpperCase()}
        </text>
        <rect x="64" y="200" width="52" height="36" rx="4" fill="#141414" />
        <rect x="69" y="202" width="6" height="32" rx="2" fill="#d6b87a" opacity="0.16" />
        <line x1="64" y1="208" x2="116" y2="208" stroke="rgba(214,184,122,0.28)" strokeWidth="0.7" />
        <title>{name.toUpperCase()}</title>
      </svg>
    </div>
  );
}

function VesselIllustration({
  vesselType,
  code,
  name,
  backdrop,
  compact,
}: {
  vesselType: Product['vesselType'];
  code: string;
  name: string;
  backdrop: string;
  compact?: boolean;
}) {
  if (vesselType === 'tube') {
    return (
      <AluminumTubeIllustration
        code={code}
        name={name}
        line1="HYDRA-SILK"
        line2="GEL CREAM"
        volume="50 ml"
        tone="mist"
        compact={compact}
      />
    );
  }

  if (vesselType === 'azelaic') {
    return (
      <AluminumTubeIllustration
        code={code}
        name={name}
        line1="AZELAIC 10%"
        line2="BRIGHTENING"
        volume="40 ml"
        tone="champagne"
        compact={compact}
      />
    );
  }

  return (
    <div
      className="flex h-full w-full flex-col items-center justify-center p-4 text-center"
      style={{ backgroundColor: backdrop }}
    >
      <SerbilMonogram className="h-8 w-8 text-[#171715]" secondaryColor="#8C6E3B" />
      <span className="mt-2 font-mono text-[11px] tracking-widest text-[#4E4D49]">{code}</span>
      <span className="mt-1 font-serif text-lg leading-tight text-[#171715]">{name}</span>
    </div>
  );
}

export function ProductVisual({
  name,
  code,
  backdrop,
  image,
  vesselType,
  className = '',
  imgClassName = '',
  compact = false,
  hideLabel = false,
}: ProductVisualProps) {
  const [failed, setFailed] = useState(false);
  const product = PRODUCTS.find((p) => p.code === code && p.vesselType === vesselType);

  if (!image || failed) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: backdrop }}>
        <VesselIllustration
          vesselType={vesselType}
          code={code}
          name={name}
          backdrop={backdrop}
          compact={compact}
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: backdrop }}>
      <div className={`relative h-full w-full ${imgClassName}`}>
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading={compact ? 'lazy' : 'eager'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover object-center"
        />
        {!compact && !hideLabel && product && (
          <PrintedBottleLabel vesselType={vesselType} product={product} />
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  GENERATED_MONOGRAM,
  PACKAGING_TRIO_IMAGE,
  PRODUCTS,
  REF_ARCHITECTURAL_TYPE,
  REF_MONOGRAM_CIRCLE,
  formatPrice,
  type CurrencyCode,
  type Product,
} from '../data/catalog';
import { SerbilMonogram } from './SerbilMonogram';

interface PackagingShowcaseProps {
  currency: CurrencyCode;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

type FinishPresetId = 'obsidian' | 'alabaster' | 'greige' | 'deboss';
type PreviewMode = 'carton' | 'label' | 'sleeve';

const FINISH_PRESETS: Array<{
  id: FinishPresetId;
  label: string;
  bg: string;
  ink: string;
  accent: string;
  border: string;
  swatch: string;
  note: string;
}> = [
  {
    id: 'obsidian',
    label: 'Gold on Obsidian',
    bg: '#141414',
    ink: '#F4F2EE',
    accent: '#D6B87A',
    border: 'rgba(214,184,122,0.28)',
    swatch: '#141414',
    note: 'Signature serum & evening treatment carton finish with brushed champagne foil.',
  },
  {
    id: 'alabaster',
    label: 'Obsidian on Alabaster',
    bg: '#FAF9F6',
    ink: '#171715',
    accent: '#8C6E3B',
    border: 'rgba(23,23,21,0.12)',
    swatch: '#FAF9F6',
    note: 'Gallery-white uncoated cotton board printed in deep matte charcoal ink.',
  },
  {
    id: 'greige',
    label: 'Charcoal on Greige',
    bg: '#DAD7D1',
    ink: '#1E1E1C',
    accent: '#6E5832',
    border: 'rgba(23,23,21,0.14)',
    swatch: '#DAD7D1',
    note: 'Architectural stone paperboard paired with extended hairline rules and wide tracking.',
  },
  {
    id: 'deboss',
    label: 'Blind Deboss',
    bg: '#ECEAE5',
    ink: '#87837B',
    accent: '#A19D94',
    border: 'rgba(23,23,21,0.12)',
    swatch: '#ECEAE5',
    note: 'Uninked brass-die impression pressed 0.4 mm deep into heavyweight cotton board.',
  },
];

const REFERENCE_BOARDS = [
  {
    num: '01',
    title: 'Signature Faceted Monogram',
    subtitle: 'Generated Primary Emblem · Obsidian & Gold',
    image: GENERATED_MONOGRAM,
    bg: '#141414',
    alt: 'Distinct faceted champagne gold and matte obsidian double-S monogram for Serbil Studio',
  },
  {
    num: '02',
    title: 'Interlocking SS Seal',
    subtitle: 'Secondary Mark Study · Circular Arc',
    image: REF_MONOGRAM_CIRCLE,
    bg: '#FFFFFF',
    alt: 'Minimalist interlocking black SS circular monogram on white',
  },
  {
    num: '03',
    title: 'Greige Architectural Type',
    subtitle: 'Layout & Hairline Proportion Study',
    image: REF_ARCHITECTURAL_TYPE,
    bg: '#D9D6D0',
    alt: 'Architectural minimalist wordmark on warm stone greige background',
  },
];

// Mapped inside the three debossed vertical frames on packaging_carton_trio_1798810932792.jpg (4:3)
const PHOTO_CARTONS = [
  {
    id: 'oat-cleanser',
    left: 28.4,
    top: 34.0,
    width: 11.4,
    height: 41.0,
    ink: '#171715',
    accent: '#8C6E3B',
    code: 'NO. 01',
    line1: 'OAT MILK',
    line2: 'CLEANSER',
    vol: '150 ML',
  },
  {
    id: 'dewdrop-serum',
    left: 46.2,
    top: 34.0,
    width: 11.6,
    height: 41.5,
    ink: '#161715',
    accent: '#4F3F24',
    code: 'NO. 02',
    line1: 'NIACINAMIDE',
    line2: 'DEWDROP',
    vol: '30 ML',
  },
  {
    id: 'cloud-cream',
    left: 63.8,
    top: 34.0,
    width: 11.4,
    height: 41.0,
    ink: '#171715',
    accent: '#7A6034',
    code: 'NO. 03',
    line1: 'CERAMIDE',
    line2: 'CLOUD CREAM',
    vol: '50 ML',
  },
];

function CartonPhotoOverlay({ item }: { item: (typeof PHOTO_CARTONS)[number] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute mix-blend-multiply"
      style={{
        left: `${item.left}%`,
        top: `${item.top}%`,
        width: `${item.width}%`,
        height: `${item.height}%`,
      }}
    >
      <svg viewBox="0 0 100 220" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(27, 22) scale(0.46)" fill="none" strokeLinejoin="miter" strokeLinecap="square">
          <path d="M 28 33 L 50 13 L 72 33 L 72 45" stroke={item.accent} strokeWidth="3.2" />
          <path d="M 72 67 L 50 87 L 28 67 L 28 55" stroke={item.accent} strokeWidth="3.2" />
          <path d="M 65 36 L 50 23 L 34 36 L 66 64 L 50 77 L 35 64" stroke={item.ink} strokeWidth="5.8" />
          <path
            d="M 64 31 L 50 19 L 36 31 L 36 39 L 64 61 L 64 69 L 50 81 L 36 69"
            stroke={item.accent}
            strokeWidth="1.6"
            opacity="0.9"
          />
        </g>

        <text
          x="50"
          y="86"
          textAnchor="middle"
          fill={item.ink}
          fontFamily="Tenor Sans, Manrope, sans-serif"
          fontSize="14.5"
          fontWeight="400"
          letterSpacing="2.8"
        >
          SERBIL
        </text>
        <text
          x="50"
          y="97"
          textAnchor="middle"
          fill={item.accent}
          fontFamily="Manrope, sans-serif"
          fontSize="5.8"
          fontWeight="400"
          letterSpacing="3"
        >
          STUDIO
        </text>

        <line x1="20" y1="109" x2="80" y2="109" stroke={item.accent} strokeWidth="0.7" opacity="0.45" />

        <text
          x="50"
          y="129"
          textAnchor="middle"
          fill={item.ink}
          fontFamily="Manrope, sans-serif"
          fontSize="7.4"
          fontWeight="500"
          letterSpacing="1.2"
        >
          {item.line1}
        </text>
        <text
          x="50"
          y="141"
          textAnchor="middle"
          fill={item.ink}
          fontFamily="Manrope, sans-serif"
          fontSize="7.1"
          fontWeight="500"
          letterSpacing="1.1"
        >
          {item.line2}
        </text>

        <line x1="28" y1="162" x2="72" y2="162" stroke={item.accent} strokeWidth="0.6" opacity="0.35" />

        <text
          x="50"
          y="179"
          textAnchor="middle"
          fill={item.accent}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="6.7"
          letterSpacing="1"
        >
          {item.code}
        </text>
        <text
          x="50"
          y="192"
          textAnchor="middle"
          fill={item.ink}
          fontFamily="IBM Plex Mono, monospace"
          fontSize="6.2"
          opacity="0.78"
        >
          {item.vol}
        </text>
      </svg>
    </div>
  );
}

function FoldedCartonMockup({ product }: { product: Product }) {
  const pkg = product.packaging;
  const isJar = product.vesselType === 'jar';

  return (
    <div className="flex w-full items-center justify-center py-4 sm:py-6">
      <div
        className="relative flex items-stretch"
        style={{ filter: 'drop-shadow(0 24px 34px rgba(20, 20, 19, 0.16))' }}
      >
        <div
          className="flex flex-col justify-between p-4 text-[10px] sm:p-5"
          style={{
            width: isJar ? '92px' : '74px',
            minHeight: isJar ? '220px' : '326px',
            backgroundColor: pkg.cartonSideBg,
            color: pkg.cartonInk,
            borderRight: `1px solid ${pkg.borderInk}`,
            transform: 'skewY(6deg)',
            transformOrigin: 'right center',
          }}
        >
          <div className="font-mono text-[9px] leading-snug opacity-80">
            <div className="font-medium opacity-100">{product.code.toUpperCase()}</div>
            <div className="mt-0.5">{product.volume.toUpperCase()}</div>
          </div>

          <div className="space-y-2.5 text-[8.5px] leading-snug opacity-85">
            <div>
              <div className="font-mono text-[7px] tracking-wider opacity-65">ACTIVES</div>
              <div className="mt-0.5">{product.actives[0]}</div>
            </div>
            <div>
              <div className="font-mono text-[7px] tracking-wider opacity-65">LOT</div>
              <div className="font-mono">{pkg.batchCode}</div>
            </div>
            <div className="pt-1">
              <div className="flex h-6 items-stretch gap-[1.5px]" aria-hidden="true">
                {[2, 1, 1, 3, 1, 2, 1, 1, 2, 1, 3, 1, 1, 2, 1].map((w, i) => (
                  <span
                    key={i}
                    style={{
                      width: `${w}px`,
                      backgroundColor: pkg.cartonInk,
                      opacity: 0.72,
                    }}
                  />
                ))}
              </div>
              <div className="mt-1 font-mono text-[6.5px] tracking-wider opacity-70">
                {pkg.sku}
              </div>
            </div>
          </div>
        </div>

        <div
          className="relative flex flex-col justify-between p-5 sm:p-7"
          style={{
            width: isJar ? '228px' : '198px',
            minHeight: isJar ? '220px' : '326px',
            backgroundColor: pkg.cartonBg,
            color: pkg.cartonInk,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
            style={{ borderBottom: `1px solid ${pkg.borderInk}` }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3"
            style={{ border: `1px solid ${pkg.borderInk}` }}
          />

          <div className="relative z-10 flex flex-col items-center pt-2 text-center">
            <SerbilMonogram
              variant="mark"
              className="h-11 w-11"
              color={pkg.cartonInk}
              secondaryColor={pkg.cartonAccent}
            />
            <span className="mt-2 font-serif text-[18px] font-normal tracking-[0.24em]">
              SERBIL
            </span>
            <span
              className="font-sans text-[8px] font-normal tracking-[0.38em]"
              style={{ color: pkg.cartonAccent }}
            >
              STUDIO
            </span>
          </div>

          <div
            className="relative z-10 my-3 text-center"
            style={{
              borderTop: `1px solid ${pkg.borderInk}`,
              borderBottom: `1px solid ${pkg.borderInk}`,
              padding: '12px 6px',
            }}
          >
            <div className="font-sans text-[11px] font-medium tracking-[0.18em]">
              {pkg.labelLines[0]}
            </div>
            {pkg.labelLines[1] && (
              <div className="mt-0.5 font-sans text-[11px] font-medium tracking-[0.18em]">
                {pkg.labelLines[1]}
              </div>
            )}
            <div className="mt-2 text-[10px] leading-tight opacity-85" style={{ color: pkg.cartonAccent }}>
              {pkg.subtitle}
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between font-mono text-[9px]">
            <span style={{ color: pkg.cartonAccent }}>{product.code.toUpperCase()}</span>
            <span>{product.volume.toUpperCase()}</span>
            <span className="opacity-75">PAO {pkg.pao}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function LabelSpecMockup({ product }: { product: Product }) {
  const pkg = product.packaging;
  return (
    <div className="flex w-full items-center justify-center py-6">
      <div
        className="relative w-full max-w-[390px] border p-7 sm:p-8"
        style={{
          backgroundColor: '#FAF9F6',
          borderColor: 'rgba(23,23,21,0.16)',
          color: '#171715',
          boxShadow: '0 14px 28px rgba(20,20,19,0.06)',
        }}
      >
        <span aria-hidden="true" className="absolute -left-2 top-0 h-px w-2 bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute left-0 -top-2 h-2 w-px bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute -right-2 top-0 h-px w-2 bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute right-0 -top-2 h-2 w-px bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute -left-2 bottom-0 h-px w-2 bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute left-0 -bottom-2 h-2 w-px bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute -right-2 bottom-0 h-px w-2 bg-[#B9975B]" />
        <span aria-hidden="true" className="absolute right-0 -bottom-2 h-2 w-px bg-[#B9975B]" />

        <div className="flex items-start justify-between gap-4 border-b border-[#B9975B]/35 pb-4">
          <div className="flex items-center gap-3">
            <SerbilMonogram
              variant="mark"
              className="h-10 w-10 text-[#171715]"
              secondaryColor="#8C6E3B"
            />
            <div>
              <div className="font-serif text-[19px] font-normal leading-none tracking-[0.22em]">
                SERBIL
              </div>
              <div className="mt-1.5 font-sans text-[9px] tracking-[0.28em] text-[#8C6E3B]">
                STUDIO · {product.code.toUpperCase()}
              </div>
            </div>
          </div>
          <div className="text-right font-mono text-[10px] text-[#4E4D49]">
            <div>{product.volume.toUpperCase()}</div>
            <div className="mt-0.5 text-[#6C6A64]">{product.schedule}</div>
          </div>
        </div>

        <div className="py-5">
          <h4 className="font-serif text-[28px] font-normal leading-[1.1] tracking-[0.02em] text-[#171715]">
            {product.name}
          </h4>
          <p className="mt-2 font-mono text-[11px] text-[#8C6E3B]">{pkg.subtitle}</p>
          <p className="mt-3 text-[13px] leading-relaxed text-[#4E4D49]">{product.usage}</p>
        </div>

        <div className="flex items-end justify-between gap-4 border-t border-[#171715]/12 pt-4 text-[11px]">
          <div className="text-[#4E4D49]">
            <span className="font-medium text-[#171715]">Key Actives: </span>
            {product.actives.join(' · ')}
          </div>
          <span className="shrink-0 font-mono text-[10px] text-[#6C6A64]">
            Lot {pkg.batchCode}
          </span>
        </div>
      </div>
    </div>
  );
}

function FlatSleeveMockup({ product }: { product: Product }) {
  const pkg = product.packaging;
  const panels = [
    { id: 'back', title: 'Back Panel', width: 'flex-1' },
    { id: 'spine-l', title: 'Left Spine', width: 'w-20 sm:w-24' },
    { id: 'front', title: 'Front Face', width: 'flex-[1.15]' },
    { id: 'spine-r', title: 'Right Spine', width: 'w-20 sm:w-24' },
  ];

  return (
    <div className="w-full overflow-x-auto py-6">
      <div className="mx-auto flex min-w-[440px] max-w-[540px] flex-col">
        <div className="flex">
          <div className="flex-1" />
          <div className="w-20 sm:w-24" />
          <div
            className="h-7 flex-[1.15] border border-b-0 border-dashed"
            style={{ backgroundColor: pkg.cartonBg, borderColor: pkg.borderInk }}
          />
          <div className="w-20 sm:w-24" />
        </div>

        <div
          className="flex min-h-[214px] border"
          style={{ borderColor: pkg.borderInk, color: pkg.cartonInk }}
        >
          {panels.map((panel, idx) => (
            <div
              key={panel.id}
              className={`${panel.width} flex flex-col justify-between p-3 text-center ${
                idx < panels.length - 1 ? 'border-r border-dashed' : ''
              }`}
              style={{
                backgroundColor: panel.id === 'front' ? pkg.cartonBg : pkg.cartonSideBg,
                borderColor: pkg.borderInk,
              }}
            >
              <span className="font-mono text-[8px] uppercase tracking-wider opacity-60">
                {panel.title}
              </span>

              {panel.id === 'front' && (
                <div className="flex flex-col items-center py-2">
                  <SerbilMonogram
                    variant="mark"
                    className="h-8 w-8"
                    color={pkg.cartonInk}
                    secondaryColor={pkg.cartonAccent}
                  />
                  <span className="mt-1.5 font-serif text-[12px] tracking-[0.2em]">SERBIL</span>
                  <span className="mt-2 font-sans text-[8.5px] font-medium tracking-[0.14em]">
                    {pkg.labelLines.join(' ')}
                  </span>
                  <span className="mt-1 font-mono text-[8px]" style={{ color: pkg.cartonAccent }}>
                    {product.volume}
                  </span>
                </div>
              )}

              {panel.id === 'back' && (
                <div className="space-y-1.5 text-left text-[8.5px] leading-snug opacity-85">
                  <div className="font-medium">Formulation Notes</div>
                  <div>{product.skinTypes}</div>
                  <div className="pt-1 font-mono text-[7.5px] opacity-75">
                    Fragrance Free · Vegan
                  </div>
                </div>
              )}

              {panel.id === 'spine-l' && (
                <div className="flex items-center justify-center">
                  <span
                    className="font-mono text-[8px] tracking-widest opacity-80"
                    style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                  >
                    {product.code.toUpperCase()} · {pkg.batchCode}
                  </span>
                </div>
              )}

              {panel.id === 'spine-r' && (
                <div className="flex items-center justify-center">
                  <SerbilMonogram
                    variant="seal"
                    className="h-11 w-11"
                    color={pkg.cartonInk}
                    secondaryColor={pkg.cartonAccent}
                  />
                </div>
              )}

              <span className="font-mono text-[7px] opacity-55">
                {panel.id === 'front' ? pkg.dimensions : `PAO ${pkg.pao}`}
              </span>
            </div>
          ))}
        </div>

        <div className="flex">
          <div className="flex-1" />
          <div className="w-20 sm:w-24" />
          <div
            className="h-6 flex-[1.15] border border-t-0 border-dashed"
            style={{ backgroundColor: pkg.cartonSideBg, borderColor: pkg.borderInk }}
          />
          <div className="w-20 sm:w-24" />
        </div>
      </div>
    </div>
  );
}

export function PackagingShowcase({
  currency,
  onQuickView,
  onAddToCart,
}: PackagingShowcaseProps) {
  const [finishId, setFinishId] = useState<FinishPresetId>('obsidian');
  const [selectedProductId, setSelectedProductId] = useState<string>(PRODUCTS[1].id);
  const [previewMode, setPreviewMode] = useState<PreviewMode>('carton');
  const [cartonPhotoFailed, setCartonPhotoFailed] = useState(false);

  const finish = FINISH_PRESETS.find((p) => p.id === finishId) ?? FINISH_PRESETS[0];
  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0];

  return (
    <section id="packaging" className="border-b border-[#171715]/10 bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#171715]/12 pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
              BRAND IDENTITY &amp; PACKAGING
            </p>
            <h2 className="mt-2 font-serif text-[clamp(2.25rem,3.6vw,3.15rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#171715]">
              Monogram &amp; Carton Architecture
            </h2>
          </div>
          <p className="max-w-[46ch] text-[15px] font-light leading-relaxed text-[#4E4D49]">
            Anchored by the distinct faceted double-S monogram — pairing obsidian-and-gold foil
            cartons, blind-debossed cotton labels, and minimalist modern typography.
          </p>
        </div>

        {/* Row 1: Uploaded Reference Identity Direction Spread */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {REFERENCE_BOARDS.map((ref) => (
            <figure
              key={ref.num}
              className="flex flex-col overflow-hidden border border-[#171715]/12 bg-[#F4F2EE]"
            >
              <div
                className="flex aspect-[4/3] w-full items-center justify-center p-6"
                style={{ backgroundColor: ref.bg }}
              >
                <img
                  src={ref.image}
                  alt={ref.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-3 border-t border-[#171715]/10 bg-[#FAF9F6] px-5 py-4">
                <div>
                  <div className="font-serif text-[20px] font-normal tracking-[0.02em] text-[#171715]">
                    {ref.title}
                  </div>
                  <div className="mt-0.5 text-[12px] font-light text-[#6C6A64]">{ref.subtitle}</div>
                </div>
                <span className="font-mono text-[11px] tabular-nums text-[#8C6E3B]">
                  {ref.num}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Row 2: Photographed Carton Trio + Redesigned Monogram System */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.06fr_0.94fr]">
          <div className="flex items-center justify-center overflow-hidden border border-[#171715]/12 bg-[#E7E4DE]">
            {!cartonPhotoFailed ? (
              <div className="relative aspect-[4/3] w-full">
                <img
                  src={PACKAGING_TRIO_IMAGE}
                  alt="Serbil Studio outer cotton paperboard folding cartons in alabaster, sage, and greige"
                  referrerPolicy="no-referrer"
                  onError={() => setCartonPhotoFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
                {PHOTO_CARTONS.map((item) => (
                  <CartonPhotoOverlay key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="flex aspect-[4/3] w-full flex-col items-center justify-center p-8 text-center">
                <SerbilMonogram variant="seal" className="h-24 w-24 text-[#171715]" secondaryColor="#B9975B" />
                <span className="mt-4 font-serif text-2xl text-[#171715]">
                  350gsm Cotton Paperboard Cartons
                </span>
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between border border-[#171715]/12 bg-[#F4F2EE] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-[12px] font-medium tracking-[0.18em] text-[#171715]">
                  TYPOGRAPHY &amp; MARK SYSTEM
                </span>
                <div className="flex items-center gap-2" role="group" aria-label="Select print finish">
                  {FINISH_PRESETS.map((preset) => {
                    const active = preset.id === finishId;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => setFinishId(preset.id)}
                        title={preset.label}
                        aria-label={preset.label}
                        aria-pressed={active}
                        className={`h-6 w-6 rounded-full border transition-transform duration-200 ${
                          active
                            ? 'scale-110 ring-2 ring-[#B9975B] ring-offset-2 ring-offset-[#F4F2EE]'
                            : 'hover:scale-105'
                        }`}
                        style={{
                          backgroundColor: preset.swatch,
                          borderColor: 'rgba(23,23,21,0.28)',
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              <div
                className="mt-5 grid grid-cols-2 items-center gap-6 border p-6 transition-colors duration-300 sm:grid-cols-4 sm:p-7"
                style={{
                  backgroundColor: finish.bg,
                  borderColor: finish.border,
                  color: finish.ink,
                }}
              >
                <div className="flex flex-col items-center gap-2.5 text-center">
                  <SerbilMonogram
                    variant="mark"
                    className="h-14 w-14"
                    color={finish.ink}
                    secondaryColor={finish.accent}
                  />
                  <span className="font-mono text-[9.5px] opacity-75">SS Seal</span>
                </div>
                <div className="flex flex-col items-center gap-2.5 text-center">
                  <SerbilMonogram
                    variant="ribbon"
                    className="h-14 w-14"
                    color={finish.ink}
                    secondaryColor={finish.accent}
                  />
                  <span className="font-mono text-[9.5px] opacity-75">Gold Ribbon</span>
                </div>
                <div className="flex flex-col items-center gap-2.5 text-center">
                  <SerbilMonogram
                    variant="seal"
                    className="h-16 w-16"
                    color={finish.ink}
                    secondaryColor={finish.accent}
                  />
                  <span className="font-mono text-[9.5px] opacity-75">Crest</span>
                </div>
                <div className="flex flex-col items-center gap-2.5 text-center">
                  <SerbilMonogram
                    variant="arch"
                    className="h-16 w-16"
                    color={finish.ink}
                    secondaryColor={finish.accent}
                  />
                  <span className="font-mono text-[9.5px] opacity-75">Lockup</span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-[#171715]/12 pt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-[23px] font-normal text-[#171715]">
                  {finish.label}
                </span>
                <span className="font-mono text-[11px] text-[#8C6E3B]">
                  Tenor Sans + Manrope + IBM Plex Mono
                </span>
              </div>
              <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#4E4D49]">
                {finish.note}
              </p>
            </div>
          </div>
        </div>

        {/* Row 3: Interactive Carton & Label Studio */}
        <div className="mt-10 border border-[#171715]/12 bg-[#F4F2EE] p-6 sm:p-9">
          <div className="flex flex-col justify-between gap-4 border-b border-[#171715]/12 pb-6 lg:flex-row lg:items-center">
            <div>
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] text-[#8C6E3B]">
                PACKAGING SPECIFICATIONS
              </span>
              <h3 className="mt-1.5 font-serif text-[28px] font-normal leading-tight text-[#171715]">
                Inspect Carton &amp; Label by Product
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Packaging view mode"
              className="flex w-fit items-center gap-1 border border-[#171715]/12 bg-[#EAE7E1] p-1"
            >
              {(
                [
                  { id: 'carton', label: 'Folded Carton' },
                  { id: 'label', label: 'Bottle Label' },
                  { id: 'sleeve', label: 'Flat Sleeve' },
                ] as const
              ).map((mode) => {
                const active = previewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPreviewMode(mode.id)}
                    className={`h-9 shrink-0 whitespace-nowrap px-4 text-[12px] font-medium tracking-[0.06em] transition-colors duration-200 ${
                      active
                        ? 'bg-[#141414] text-[#F4F2EE]'
                        : 'text-[#4E4D49] hover:text-[#171715]'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {PRODUCTS.map((product) => {
              const active = product.id === selectedProduct.id;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProductId(product.id)}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap border px-4 text-[12px] font-medium tracking-[0.05em] transition-colors duration-200 ${
                    active
                      ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                      : 'border-[#171715]/15 bg-[#FAF9F6] text-[#171715] hover:border-[#B9975B]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full border border-black/25"
                    style={{ backgroundColor: product.packaging.cartonBg }}
                  />
                  <span className="font-mono text-[10px] opacity-75">{product.code}</span>
                  <span>{product.name}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="flex min-h-[380px] items-center justify-center border border-[#171715]/10 bg-[#DAD7D1]/60 px-4 sm:px-8">
              {previewMode === 'carton' && <FoldedCartonMockup product={selectedProduct} />}
              {previewMode === 'label' && <LabelSpecMockup product={selectedProduct} />}
              {previewMode === 'sleeve' && <FlatSleeveMockup product={selectedProduct} />}
            </div>

            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] text-[#8C6E3B]">
                <span>{selectedProduct.code}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProduct.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProduct.volume}</span>
              </div>
              <h4 className="mt-2 font-serif text-[34px] font-normal leading-[1.08] tracking-[0.01em] text-[#171715]">
                {selectedProduct.name}
              </h4>
              <p className="mt-2.5 text-[14px] font-light leading-relaxed text-[#4E4D49]">
                {selectedProduct.short}
              </p>

              <dl className="mt-6 divide-y divide-[#171715]/12 border-y border-[#171715]/12 text-[13px]">
                <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-[#6C6A64]">Carton Board</dt>
                  <dd className="font-medium text-[#171715]">
                    {selectedProduct.packaging.paperStock}
                  </dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-[#6C6A64]">Print Finish</dt>
                  <dd className="text-[#171715]">{selectedProduct.packaging.finish}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-[#6C6A64]">Dimensions</dt>
                  <dd className="font-mono tabular-nums text-[#171715]">
                    {selectedProduct.packaging.dimensions}
                  </dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-[#6C6A64]">Vessel</dt>
                  <dd className="text-[#171715]">{selectedProduct.packaging.vesselMaterial}</dd>
                </div>
                <div className="grid grid-cols-[120px_1fr] gap-3 py-3">
                  <dt className="text-[#6C6A64]">Batch / SKU</dt>
                  <dd className="font-mono tabular-nums text-[#171715]">
                    {selectedProduct.packaging.batchCode} · {selectedProduct.packaging.sku}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onAddToCart(selectedProduct)}
                  className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap bg-[#141414] px-6 text-[12px] font-medium tracking-[0.12em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
                >
                  ADD TO BAG — {formatPrice(selectedProduct.price, currency)}
                </button>
                <button
                  type="button"
                  onClick={() => onQuickView(selectedProduct)}
                  className="inline-flex h-11 shrink-0 items-center justify-center whitespace-nowrap border border-[#171715]/25 px-6 text-[12px] font-medium tracking-[0.1em] text-[#171715] transition-colors duration-200 hover:border-[#141414] hover:bg-[#EAE7E1]"
                >
                  Formula Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

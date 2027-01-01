import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  CURRENCIES,
  GENERATED_MONOGRAM,
  HERO_IMAGE,
  INGREDIENTS,
  PRODUCTS,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  REVIEWS,
  formatPrice,
  getRecommendedProducts,
  type CartItem,
  type CurrencyCode,
  type FinishChoice,
  type GoalChoice,
  type Product,
  type ProductCategory,
  type ProductSize,
  type QuizState,
  type SkinTypeChoice,
} from './data/catalog';
import { Header } from './components/Header';
import { ProductVisual } from './components/ProductVisual';
import { CartDrawer } from './components/CartDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { CheckoutModal } from './components/CheckoutModal';
import { PackagingShowcase } from './components/PackagingShowcase';
import { SerbilMonogram } from './components/SerbilMonogram';

const CART_STORAGE_KEY = 'serbil_cart_v1';

const CATEGORY_TABS: Array<{ value: 'all' | ProductCategory; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'Brightening', label: 'Brightening' },
  { value: 'Cleanser', label: 'Cleansers' },
  { value: 'Serum', label: 'Serums' },
  { value: 'Moisturizer', label: 'Moisturizers' },
  { value: 'Treatment', label: 'Treatments' },
];

const SKIN_TYPE_OPTIONS: Array<{ value: SkinTypeChoice; label: string }> = [
  { value: 'dry', label: 'Dry / Dehydrated' },
  { value: 'oily', label: 'Oily / Blemish-Prone' },
  { value: 'combination', label: 'Combination' },
  { value: 'sensitive', label: 'Reactive / Sensitive' },
];

const GOAL_OPTIONS: Array<{ value: GoalChoice; label: string }> = [
  { value: 'barrier', label: 'Barrier Repair' },
  { value: 'glow', label: 'Radiance & Tone' },
  { value: 'texture', label: 'Pores & Texture' },
  { value: 'calm', label: 'Redness Relief' },
];

const FINISH_OPTIONS: Array<{ value: FinishChoice; label: string }> = [
  { value: 'dewy', label: 'Cushiony Dewy' },
  { value: 'velvet', label: 'Balanced Satin' },
  { value: 'light', label: 'Weightless Sheer' },
];

const STANDARDS = [
  'Dermatologist Tested',
  'Vegan & Cruelty Free',
  'Fragrance Free',
  'Recyclable UV Glass',
  'Clinically Active Botanicals',
  'pH 5.2 Balanced',
];

const PILLARS = [
  {
    title: 'Cold-Processed Actives',
    body: 'Preserves delicate plant lipids, olive squalane, and antioxidant efficacy without heat degradation.',
  },
  {
    title: 'Sensitive-First Testing',
    body: 'Patch-verified on reactive skin panels before any formulation enters the studio catalog.',
  },
  {
    title: 'Refill-Ready Vessels',
    body: 'Heavyweight frosted and amber glass bottles crafted to protect actives and remain on your shelf.',
  },
  {
    title: 'Zero Filler Policy',
    body: 'No essential oils, drying sulfates, mineral oils, silicones, or artificial colorants.',
  },
];

const TYPE_TITLE: Record<SkinTypeChoice, string> = {
  dry: 'Hydrating',
  oily: 'Clarifying',
  combination: 'Balancing',
  sensitive: 'Soothing',
};

const GOAL_TITLE: Record<GoalChoice, string> = {
  barrier: 'Barrier Repair',
  glow: 'Radiance',
  texture: 'Refining',
  calm: 'Calm Comfort',
};

function loadInitialCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategory>('all');
  const [cart, setCart] = useState<CartItem[]>(loadInitialCart);
  const [promoCode, setPromoCode] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const [quiz, setQuiz] = useState<QuizState>({
    type: 'dry',
    goal: 'barrier',
    finish: 'dewy',
  });
  const [activeIngredientId, setActiveIngredientId] = useState<string>(INGREDIENTS[0].id);

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMessage, setNewsletterMessage] = useState<string | null>(null);

  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setQuickViewProduct(null);
        setCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const recommendedProducts = useMemo(() => getRecommendedProducts(quiz), [quiz]);
  const routineSubtotal = useMemo(
    () => recommendedProducts.reduce((sum, p) => sum + p.price, 0),
    [recommendedProducts],
  );
  const routineBundleTotal = routineSubtotal * (1 - PROMO_DISCOUNT_RATE);

  const activeIngredient = useMemo(
    () => INGREDIENTS.find((item) => item.id === activeIngredientId) ?? INGREDIENTS[0],
    [activeIngredientId],
  );

  const bagCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const addItemToCart = useCallback(
    (product: Product, size?: ProductSize) => {
      const chosenSize = size ?? product.sizes[0];
      const key = `${product.id}__${chosenSize.label}`;
      setCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, qty: item.qty + 1 } : item,
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            name: product.name,
            size: chosenSize.label,
            price: chosenSize.price,
            code: product.code,
            backdrop: product.backdrop,
            image: product.image,
            vesselType: product.vesselType,
            qty: 1,
          },
        ];
      });
      showToast(`Added ${product.name} to your bag`);
    },
    [showToast],
  );

  const addBundleToCart = useCallback(
    (products: Product[], toastLabel: string) => {
      setCart((prev) => {
        const next = [...prev];
        for (const product of products) {
          const chosenSize = product.sizes[0];
          const key = `${product.id}__${chosenSize.label}`;
          const existingIdx = next.findIndex((item) => item.key === key);
          if (existingIdx >= 0) {
            next[existingIdx] = { ...next[existingIdx], qty: next[existingIdx].qty + 1 };
          } else {
            next.push({
              key,
              id: product.id,
              name: product.name,
              size: chosenSize.label,
              price: chosenSize.price,
              code: product.code,
              backdrop: product.backdrop,
              image: product.image,
              vesselType: product.vesselType,
              qty: 1,
            });
          }
        }
        return next;
      });
      setPromoCode(PROMO_CODE);
      setCartOpen(true);
      showToast(toastLabel);
    },
    [showToast],
  );

  const handleAddHeroTrio = () => {
    const trio = ['oat-cleanser', 'dewdrop-serum', 'cloud-cream']
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => Boolean(p));
    addBundleToCart(trio, `Complete Barrier Trio added with ${PROMO_CODE} (15% off)`);
  };

  const handleChangeQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyPromo = (raw: string) => {
    const normalized = raw.trim().toUpperCase();
    if (normalized === PROMO_CODE) {
      setPromoCode(PROMO_CODE);
      showToast(`Code ${PROMO_CODE} applied — 15% off`);
    } else {
      showToast(`Code not recognized. Try ${PROMO_CODE}`);
    }
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned) return;
    setNewsletterMessage(`Welcome to Serbil Studio, ${cleaned}. Your code is ${PROMO_CODE}.`);
    setNewsletterEmail('');
    showToast(`Subscribed — code ${PROMO_CODE} ready`);
  };

  return (
    <div id="top" className="min-h-screen bg-[#F4F2EE] text-[#171715]">
      <Header bagCount={bagCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        {/* Hero */}
        <section className="border-b border-[#171715]/10 py-10 sm:py-14 lg:py-16">
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
            <div className="flex flex-col justify-center">
              <div className="flex items-center gap-4 text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                <span aria-hidden="true" className="h-px w-8 bg-[#B9975B]" />
                <span>MODERN CLINICAL SKINCARE</span>
              </div>

              <h1 className="mt-6 max-w-[13ch] text-balance font-serif text-[clamp(2.65rem,5vw,4.35rem)] font-normal leading-[1.02] tracking-[0.005em] text-[#171715]">
                Calm, luminous skin — <span className="text-[#8C6E3B]">without</span> the noise.
              </h1>

              <p className="mt-6 max-w-[46ch] text-[15px] font-light leading-[1.72] text-[#4E4D49]">
                Serbil Studio crafts minimalist clinical formulations rooted in architectural
                restraint. Fragrance-free, dermatologist-tested essentials designed to restore
                clarity and long-term barrier resilience.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap bg-[#141414] px-8 text-[12px] font-medium tracking-[0.16em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
                >
                  EXPLORE COLLECTION
                </a>
                <a
                  href="#packaging"
                  className="inline-flex h-12 shrink-0 items-center justify-center whitespace-nowrap border border-[#171715]/25 px-8 text-[12px] font-medium tracking-[0.14em] text-[#171715] transition-colors duration-200 hover:border-[#141414] hover:bg-[#EAE7E1]"
                >
                  BRAND IDENTITY
                </a>
              </div>

              <dl className="mt-10 grid max-w-[500px] grid-cols-3 gap-6 border-t border-[#171715]/12 pt-6">
                <div>
                  <dt className="font-serif text-[32px] font-normal leading-none tabular-nums text-[#171715]">
                    98%
                  </dt>
                  <dd className="mt-2 text-[12px] font-light leading-snug text-[#6C6A64]">
                    Softer barrier reported in 14 days
                  </dd>
                </div>
                <div>
                  <dt className="font-serif text-[32px] font-normal leading-none tabular-nums text-[#171715]">
                    0%
                  </dt>
                  <dd className="mt-2 text-[12px] font-light leading-snug text-[#6C6A64]">
                    Synthetic fragrance or drying alcohol
                  </dd>
                </div>
                <div>
                  <dt className="font-serif text-[32px] font-normal leading-none tabular-nums text-[#171715]">
                    pH 5.2
                  </dt>
                  <dd className="mt-2 text-[12px] font-light leading-snug text-[#6C6A64]">
                    Balanced to respect native flora
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative overflow-hidden border border-[#171715]/12 bg-[#E5E2DC] aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[510px]">
              {!heroImageFailed ? (
                <img
                  src={HERO_IMAGE}
                  alt="Serbil Studio frosted glass cleanser, dropper serum, and ceramic cream jar on travertine stone"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImageFailed(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[#EAE7E1] p-10 text-center">
                  <SerbilMonogram variant="seal" className="h-24 w-24 text-[#171715]" secondaryColor="#8C6E3B" />
                  <span className="mt-3 font-serif text-4xl tracking-[0.14em] text-[#171715]">
                    SERBIL STUDIO
                  </span>
                </div>
              )}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#141414]/60 via-[#141414]/20 to-transparent"
              />

              <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 border border-[#D6B87A]/35 bg-[#141414]/88 px-4 py-3.5 text-[#F4F2EE] backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <SerbilMonogram
                    variant="seal"
                    className="hidden h-11 w-11 shrink-0 text-[#F4F2EE] sm:block"
                    secondaryColor="#D6B87A"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.12em] text-[#D6B87A]">
                      BATCH 047 · RITUAL SET
                    </div>
                    <div className="truncate font-serif text-[20px] font-normal leading-tight tracking-[0.02em]">
                      The Complete Barrier Trio
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleAddHeroTrio}
                  className="h-10 shrink-0 whitespace-nowrap border border-[#D6B87A]/60 bg-transparent px-4 text-[11px] font-medium tracking-[0.14em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#B9975B] hover:text-[#141414] sm:px-5"
                >
                  ADD TRIO · −15%
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Standards Marquee */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-b border-[#171715]/10 bg-[#141414] py-3.5 text-[#F4F2EE]/80"
        >
          <div className="marquee-track items-center gap-10 font-mono text-[11px] tracking-[0.16em]">
            {[...STANDARDS, ...STANDARDS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-10 whitespace-nowrap"
              >
                <span>{label.toUpperCase()}</span>
                <span className="text-[#D6B87A]">·</span>
              </span>
            ))}
          </div>
        </div>

        {/* Shop / Core Formulations */}
        <section id="shop" className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#171715]/12 pb-8 md:flex-row md:items-end">
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                  THE APOTHECARY
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#171715]">
                  Core Formulations
                </h2>
              </div>
              <p className="max-w-[44ch] text-[15px] font-light leading-relaxed text-[#4E4D49]">
                Twelve purposeful essentials — including a dedicated brightening collection —
                designed to layer cleanly morning and evening without fragrance or irritation.
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Filter formulations by category"
                className="flex flex-wrap items-center gap-1 border border-[#171715]/12 bg-[#EAE7E1] p-1"
              >
                {CATEGORY_TABS.map((tab) => {
                  const active = activeCategory === tab.value;
                  return (
                    <button
                      key={tab.value}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(tab.value)}
                      className={`h-9 shrink-0 whitespace-nowrap px-4 text-[12px] font-medium tracking-[0.08em] transition-colors duration-200 ${
                        active
                          ? 'bg-[#141414] text-[#F4F2EE]'
                          : 'text-[#4E4D49] hover:text-[#171715]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2.5">
                <label
                  htmlFor="currency-switcher"
                  className="text-[11px] tracking-[0.14em] text-[#6C6A64]"
                >
                  CURRENCY
                </label>
                <select
                  id="currency-switcher"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="h-9 cursor-pointer border border-[#171715]/20 bg-[#FAF9F6] px-3.5 font-mono text-[12px] text-[#171715]"
                >
                  {Object.values(CURRENCIES).map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col overflow-hidden border border-[#171715]/12 bg-[#FAF9F6] transition-all duration-200 hover:-translate-y-1 hover:border-[#B9975B]/55 hover:shadow-[0_14px_34px_rgba(20,20,19,0.08)]"
                >
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setQuickViewProduct(product)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setQuickViewProduct(product);
                      }
                    }}
                    aria-label={`Quick view ${product.name}`}
                    className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden"
                  >
                    <ProductVisual
                      name={product.name}
                      code={product.code}
                      backdrop={product.backdrop}
                      image={product.image}
                      vesselType={product.vesselType}
                      className="h-full w-full"
                      imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    />
                    <span className="pointer-events-none absolute left-3.5 top-3.5 bg-[#FAF9F6]/92 px-2.5 py-1 text-[10.5px] font-medium tracking-[0.08em] text-[#171715] backdrop-blur-sm">
                      {product.tag}
                    </span>
                    <span className="pointer-events-none absolute bottom-3.5 right-3.5 bg-[#141414]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-[0.12em] text-[#F4F2EE] opacity-0 transition-all duration-200 group-hover:opacity-100">
                      QUICK VIEW
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-2 text-[11.5px] text-[#6C6A64]">
                      <span>
                        <span className="font-mono text-[#8C6E3B]">{product.code}</span>
                        <span aria-hidden="true" className="mx-1.5">
                          ·
                        </span>
                        {product.category}
                      </span>
                      <span className="font-mono tabular-nums">{product.volume}</span>
                    </div>

                    <h3 className="mt-2 font-serif text-[25px] font-normal leading-[1.14] tracking-[0.01em] text-[#171715]">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="text-left transition-colors hover:text-[#8C6E3B]"
                      >
                        {product.name}
                      </button>
                    </h3>

                    <p className="mt-2 flex-1 text-[14px] font-light leading-relaxed text-[#4E4D49]">
                      {product.short}
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#171715]/10 pt-4">
                      <span className="font-mono text-[15px] font-medium tabular-nums text-[#171715]">
                        {formatPrice(product.price, currency)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addItemToCart(product)}
                        className="inline-flex h-10 shrink-0 items-center justify-center whitespace-nowrap bg-[#141414] px-5 text-[11px] font-medium tracking-[0.14em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
                      >
                        ADD TO BAG
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Reference-Driven Identity, Monogram & Packaging Showcase */}
        <PackagingShowcase
          currency={currency}
          onQuickView={setQuickViewProduct}
          onAddToCart={(product) => addItemToCart(product)}
        />

        {/* Routine Builder */}
        <section
          id="routine"
          className="border-b border-[#171715]/10 bg-[#EAE7E1] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                  ROUTINE FINDER
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#171715]">
                  Build Your Daily Ritual
                </h2>
              </div>
              <p className="max-w-[44ch] text-[15px] font-light leading-relaxed text-[#4E4D49]">
                Select your skin profile to assemble a tailored morning and evening protocol with
                an automatic 15% bundle savings.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 border border-[#171715]/12 bg-[#FAF9F6] p-6 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
              <div className="space-y-7">
                <div>
                  <span className="block text-[12px] font-medium tracking-[0.14em] text-[#171715]">
                    01. SKIN TYPE
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SKIN_TYPE_OPTIONS.map((option) => {
                      const active = quiz.type === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setQuiz((prev) => ({ ...prev, type: option.value }))}
                          className={`h-10 shrink-0 whitespace-nowrap border px-4 text-[13px] font-normal transition-colors duration-200 ${
                            active
                              ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                              : 'border-[#171715]/15 bg-[#F4F2EE] text-[#171715] hover:border-[#B9975B]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-[12px] font-medium tracking-[0.14em] text-[#171715]">
                    02. PRIMARY FOCUS
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {GOAL_OPTIONS.map((option) => {
                      const active = quiz.goal === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setQuiz((prev) => ({ ...prev, goal: option.value }))}
                          className={`h-10 shrink-0 whitespace-nowrap border px-4 text-[13px] font-normal transition-colors duration-200 ${
                            active
                              ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                              : 'border-[#171715]/15 bg-[#F4F2EE] text-[#171715] hover:border-[#B9975B]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-[12px] font-medium tracking-[0.14em] text-[#171715]">
                    03. PREFERRED FINISH
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {FINISH_OPTIONS.map((option) => {
                      const active = quiz.finish === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => setQuiz((prev) => ({ ...prev, finish: option.value }))}
                          className={`h-10 shrink-0 whitespace-nowrap border px-4 text-[13px] font-normal transition-colors duration-200 ${
                            active
                              ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                              : 'border-[#171715]/15 bg-[#F4F2EE] text-[#171715] hover:border-[#B9975B]'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between border border-[#171715]/10 bg-[#F4F2EE] p-6 sm:p-7">
                <div>
                  <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#8C6E3B]">
                    RECOMMENDED PROTOCOL
                  </p>
                  <h3 className="mt-1.5 font-serif text-[28px] font-normal leading-[1.12] tracking-[0.01em] text-[#171715]">
                    The {TYPE_TITLE[quiz.type]} {GOAL_TITLE[quiz.goal]} Ritual
                  </h3>
                  <p className="mt-2 text-[14px] font-light text-[#4E4D49]">
                    Curated {recommendedProducts.length}-step routine matched to your {quiz.finish}{' '}
                    finish preference.
                  </p>

                  <ol className="mt-5 divide-y divide-[#171715]/10">
                    {recommendedProducts.map((product, index) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-4 py-3.5"
                      >
                        <div className="flex min-w-0 items-center gap-3.5">
                          <span className="font-mono text-[12px] tabular-nums text-[#8C6E3B]">
                            0{index + 1}
                          </span>
                          <div className="min-w-0">
                            <button
                              type="button"
                              onClick={() => setQuickViewProduct(product)}
                              className="block truncate text-left text-[14px] font-medium text-[#171715] hover:text-[#8C6E3B]"
                            >
                              {product.name}
                            </button>
                            <span className="text-[12px] font-light text-[#6C6A64]">
                              {product.actives[0]} · {product.volume}
                            </span>
                          </div>
                        </div>
                        <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#8C6E3B]">
                          {product.schedule}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#171715]/12 pt-5">
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[13px] tabular-nums text-[#6C6A64] line-through">
                        {formatPrice(routineSubtotal, currency)}
                      </span>
                      <span className="font-mono text-[20px] font-medium tabular-nums text-[#171715]">
                        {formatPrice(routineBundleTotal, currency)}
                      </span>
                    </div>
                    <span className="text-[12px] text-[#8C6E3B]">
                      15% bundle savings via {PROMO_CODE}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      addBundleToCart(
                        recommendedProducts,
                        `Ritual bundle added with ${PROMO_CODE} (15% off)`,
                      )
                    }
                    className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-[#141414] px-6 text-[12px] font-medium tracking-[0.14em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
                  >
                    <span>ADD FULL RITUAL</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Active Ingredients */}
        <section id="ingredients" className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                  RADICAL TRANSPARENCY
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#171715]">
                  Active Ingredients
                </h2>
              </div>
              <p className="max-w-[44ch] text-[15px] font-light leading-relaxed text-[#4E4D49]">
                Every percentage is disclosed deliberately. Select any active to review its clinical
                purpose inside our formulations.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INGREDIENTS.map((ing) => {
                const active = ing.id === activeIngredient.id;
                return (
                  <button
                    key={ing.id}
                    type="button"
                    onClick={() => setActiveIngredientId(ing.id)}
                    className={`flex flex-col items-start border p-6 text-left transition-colors duration-200 ${
                      active
                        ? 'border-[#B9975B] bg-[#141414] text-[#F4F2EE]'
                        : 'border-[#171715]/12 bg-[#FAF9F6] text-[#171715] hover:border-[#B9975B]/60'
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        active ? 'text-[#D6B87A]' : 'text-[#8C6E3B]'
                      }`}
                    >
                      {ing.num} · {ing.concentration}
                    </span>
                    <h3 className="mt-3 font-serif text-[26px] font-normal leading-tight tracking-[0.01em]">
                      {ing.name}
                    </h3>
                    <p
                      className={`mt-2 text-[14px] font-light leading-relaxed ${
                        active ? 'text-[#F4F2EE]/78' : 'text-[#4E4D49]'
                      }`}
                    >
                      {ing.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-col justify-between gap-6 border border-[#171715]/12 bg-[#FAF9F6] p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="max-w-[66ch]">
                <p className="font-mono text-[11px] tracking-[0.08em] text-[#8C6E3B]">
                  FORMULATION INSIGHT · {activeIngredient.name.toUpperCase()} (
                  {activeIngredient.concentration})
                </p>
                <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#4E4D49]">
                  {activeIngredient.detail}
                </p>
              </div>
              <div className="shrink-0 sm:max-w-[260px] sm:text-right">
                <span className="block text-[11px] tracking-[0.14em] text-[#6C6A64]">
                  FEATURED IN
                </span>
                <strong className="mt-1 block text-[14px] font-medium text-[#171715]">
                  {activeIngredient.usedIn}
                </strong>
              </div>
            </div>
          </div>
        </section>

        {/* Studio Philosophy — showcasing obsidian & champagne gold reference emblem */}
        <section
          id="studio"
          className="border-y border-[#171715]/10 bg-[#DAD7D1]/55 py-20 sm:py-24"
        >
          <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-stretch gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="flex min-h-[380px] flex-col justify-between bg-[#141414] p-8 text-[#F4F2EE] sm:p-11">
              <div className="flex items-center justify-between gap-4">
                <span className="text-[11px] font-medium tracking-[0.26em] text-[#D6B87A]">
                  STUDIO MANIFESTO
                </span>
                <img
                  src={GENERATED_MONOGRAM}
                  alt="Serbil Studio faceted obsidian and champagne gold double-S monogram"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 object-contain"
                />
              </div>
              <blockquote className="my-10 font-serif text-[clamp(1.75rem,2.45vw,2.2rem)] font-normal leading-[1.32] tracking-[-0.01em]">
                “Great skin is not achieved by punishing the barrier, but by speaking to it gently
                and consistently.”
              </blockquote>
              <div className="flex items-center gap-3 border-t border-[#D6B87A]/25 pt-4 text-[12px] tracking-[0.14em] text-[#F4F2EE]/72">
                <span>SMALL-BATCH APOTHECARY LAB</span>
                <span aria-hidden="true" className="text-[#D6B87A]">
                  ·
                </span>
                <span>SERBIL STUDIO</span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                ABOUT SERBIL STUDIO
              </p>
              <h2 className="mt-2 max-w-[18ch] text-balance font-serif text-[clamp(2.2rem,3.6vw,3.1rem)] font-normal leading-[1.06] tracking-[0.015em] text-[#171715]">
                Formulated slowly for real skin in changing climates.
              </h2>
              <p className="mt-5 max-w-[54ch] text-[15px] font-light leading-[1.7] text-[#4E4D49]">
                Born from frustration with overcrowded routines and harsh actives, Serbil Studio
                distills skincare down to purposeful essentials that perform across humid summers
                and dry winters. Every formula is housed in UV-protective glass to preserve potency
                without excess preservatives.
              </p>

              <div className="mt-9 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
                {PILLARS.map((pillar) => (
                  <div key={pillar.title} className="border-t border-[#171715]/20 pt-4">
                    <h3 className="text-[14px] font-medium tracking-[0.06em] text-[#171715]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-light leading-relaxed text-[#4E4D49]">
                      {pillar.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="py-20 sm:py-24">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-sans text-[11px] font-medium tracking-[0.26em] text-[#8C6E3B]">
                  COMMUNITY NOTES
                </p>
                <h2 className="mt-2 font-serif text-[clamp(2.2rem,3.6vw,3.15rem)] font-normal leading-[1.06] tracking-[0.02em] text-[#171715]">
                  Observed Results
                </h2>
              </div>
              <p className="text-[15px] font-light text-[#4E4D49]">
                Average rating{' '}
                <strong className="font-mono font-medium tabular-nums text-[#171715]">
                  4.9 / 5
                </strong>{' '}
                across 1,420+ verified Serbil Studio rituals.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between border border-[#171715]/12 bg-[#FAF9F6] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-[#B9975B]"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="font-mono text-[11px] text-[#6C6A64]">{review.product}</span>
                    </div>
                    <p className="mt-5 font-serif text-[19px] font-normal leading-[1.48] tracking-[-0.005em] text-[#171715]">
                      “{review.quote}”
                    </p>
                  </div>
                  <div className="mt-7 border-t border-[#171715]/10 pt-4">
                    <div className="text-[14px] font-medium tracking-[0.03em] text-[#171715]">
                      {review.author}
                    </div>
                    <div className="text-[12px] font-light text-[#6C6A64]">{review.profile}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="bg-[#141414] py-16 text-[#F4F2EE] sm:py-20">
          <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center">
            <div className="max-w-[52ch]">
              <p className="text-[11px] font-medium tracking-[0.26em] text-[#D6B87A]">
                STUDIO LETTERS
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2rem,3.4vw,2.85rem)] font-normal leading-[1.1] tracking-[0.015em]">
                Receive 15% off your first ritual.
              </h2>
              <p className="mt-2.5 text-[15px] font-light leading-relaxed text-[#F4F2EE]/75">
                Occasional formulation notes, early batch releases, and seasonal skin guides.
              </p>
            </div>

            <div className="w-full max-w-[440px]">
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Email address for newsletter"
                  className="h-12 min-w-0 flex-1 border border-[#F4F2EE]/25 bg-[#F4F2EE]/8 px-5 text-[14px] text-[#F4F2EE] placeholder:text-[#F4F2EE]/50 focus:border-[#D6B87A]"
                />
                <button
                  type="submit"
                  className="h-12 shrink-0 whitespace-nowrap bg-[#D6B87A] px-7 text-[12px] font-medium tracking-[0.16em] text-[#141414] transition-colors duration-200 hover:bg-[#F4F2EE]"
                >
                  JOIN
                </button>
              </form>
              {newsletterMessage && (
                <p className="mt-3 text-[13px] text-[#D6B87A]" role="status">
                  {newsletterMessage}
                </p>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0F0F0E] pb-9 pt-14 text-[14px] font-light text-[#F4F2EE]/75">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#F4F2EE]/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div>
              <div className="inline-flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden border border-[#D6B87A]/25 bg-[#141414]">
                  <img
                    src={GENERATED_MONOGRAM}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className="h-full w-full scale-125 object-contain"
                  />
                </span>
                <span className="font-serif text-[20px] font-normal tracking-[0.22em] text-[#F4F2EE]">
                  SERBIL STUDIO
                </span>
              </div>
              <p className="mt-3 max-w-[30ch] leading-relaxed text-[#F4F2EE]/62">
                Modern clinical skincare crafted to support long-term barrier resilience and natural
                luminosity.
              </p>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.2em] text-[#D6B87A]">
                COLLECTION
              </h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="#shop" className="transition-colors hover:text-[#F4F2EE]">
                    All Formulations
                  </a>
                </li>
                <li>
                  <a href="#shop" className="transition-colors hover:text-[#F4F2EE]">
                    Barrier Serums
                  </a>
                </li>
                <li>
                  <a href="#shop" className="transition-colors hover:text-[#F4F2EE]">
                    Daily Cleansers
                  </a>
                </li>
                <li>
                  <a href="#routine" className="transition-colors hover:text-[#F4F2EE]">
                    Routine Finder
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.2em] text-[#D6B87A]">STUDIO</h3>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href="#packaging" className="transition-colors hover:text-[#F4F2EE]">
                    Brand Identity
                  </a>
                </li>
                <li>
                  <a href="#ingredients" className="transition-colors hover:text-[#F4F2EE]">
                    Ingredient Glossary
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition-colors hover:text-[#F4F2EE]">
                    Community Reviews
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleAddHeroTrio}
                    className="transition-colors hover:text-[#F4F2EE]"
                  >
                    The Barrier Trio
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-medium tracking-[0.2em] text-[#D6B87A]">
                CLIENT CARE
              </h3>
              <ul className="mt-4 space-y-2.5 text-[#F4F2EE]/65">
                <li>hello@serbilstudio.com</li>
                <li>Mon – Sat · 10am to 6pm</li>
                <li>Complimentary samples with every order</li>
                <li>30-day barrier happiness guarantee</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-3 pt-7 text-[12px] text-[#F4F2EE]/52 sm:flex-row sm:items-center">
            <span>© {new Date().getFullYear()} Serbil Studio. All rights reserved.</span>
            <span>Multi-currency checkout supports USD, PKR, GBP &amp; EUR</span>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cart}
        currency={currency}
        promoCode={promoCode}
        onClose={() => setCartOpen(false)}
        onChangeQty={handleChangeQty}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onClearPromo={() => setPromoCode(null)}
        onCurrencyChange={setCurrency}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      <QuickViewModal
        product={quickViewProduct}
        currency={currency}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={(product, size) => {
          addItemToCart(product, size);
          setCartOpen(true);
        }}
      />

      <CheckoutModal
        open={checkoutOpen}
        items={cart}
        currency={currency}
        promoCode={promoCode}
        onClose={() => setCheckoutOpen(false)}
        onOrderComplete={() => {
          setCart([]);
          setPromoCode(null);
        }}
      />

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap border border-[#D6B87A]/40 bg-[#141414] px-5 py-3 text-[12px] font-medium tracking-[0.06em] text-[#F4F2EE] shadow-xl transition-all duration-200 ${
          toast ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        {toast}
      </div>

      <SpeedInsights />
    </div>
  );
}

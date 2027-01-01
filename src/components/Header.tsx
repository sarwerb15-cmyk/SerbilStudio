import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { GENERATED_MONOGRAM, PROMO_CODE } from '../data/catalog';
import { SerbilMonogram } from './SerbilMonogram';

interface HeaderProps {
  bagCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#shop', label: 'Shop' },
  { href: '#packaging', label: 'Identity' },
  { href: '#routine', label: 'Routine' },
  { href: '#ingredients', label: 'Ingredients' },
  { href: '#reviews', label: 'Reviews' },
];

export function Header({ bagCount, onOpenCart }: HeaderProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [monogramFailed, setMonogramFailed] = useState(false);

  return (
    <>
      {bannerVisible && (
        <div className="relative flex h-9 items-center justify-center bg-[#141414] px-10 text-center text-[11px] font-normal tracking-[0.14em] text-[#F4F2EE]">
          <span className="truncate">
            COMPLIMENTARY SHIPPING OVER $75
            <span className="mx-2.5 text-[#D6B87A]" aria-hidden="true">
              ·
            </span>
            USE <strong className="font-mono font-medium text-[#D6B87A]">{PROMO_CODE}</strong> FOR
            15% OFF
          </span>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Dismiss announcement"
            className="absolute right-2.5 flex h-7 w-7 items-center justify-center rounded-full text-[#F4F2EE]/70 transition-colors hover:bg-[#F4F2EE]/10 hover:text-[#F4F2EE]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <header className="sticky top-0 z-40 h-16 border-b border-[#171715]/10 bg-[#F4F2EE]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single-line Tenor Sans wordmark with distinct obsidian-gold monogram */}
          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-full text-[#171715] transition-colors hover:bg-[#EAE7E1] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <a
              href="#top"
              className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap font-serif text-[21px] font-normal tracking-[0.2em] text-[#171715]"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden bg-[#141414]">
                {!monogramFailed ? (
                  <img
                    src={GENERATED_MONOGRAM}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    onError={() => setMonogramFailed(true)}
                    className="h-full w-full object-contain scale-125"
                  />
                ) : (
                  <SerbilMonogram
                    variant="mark"
                    className="h-5 w-5 text-[#F4F2EE]"
                    secondaryColor="#D6B87A"
                  />
                )}
              </span>
              <span>SERBIL STUDIO</span>
            </a>
          </div>

          {/* Zone 2: Clean single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 text-[12px] font-normal tracking-[0.16em] text-[#4E4D49] md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="shrink-0 whitespace-nowrap border-b border-transparent py-1 transition-colors duration-200 hover:border-[#B9975B] hover:text-[#171715]"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping bag, ${bagCount} items`}
              className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap border border-[#171715]/25 bg-[#FAF9F6] px-4 text-[12px] font-normal tracking-[0.12em] text-[#171715] transition-colors duration-200 hover:border-[#141414] hover:bg-[#141414] hover:text-[#F4F2EE]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>BAG</span>
              <span className="font-mono text-[11px] tabular-nums">({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
          menuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        aria-label="Mobile Navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-[min(300px,84vw)] flex-col bg-[#FAF9F6] p-6 shadow-2xl transition-transform duration-300 ease-out md:hidden ${
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#171715]/10 pb-4">
          <span className="font-serif text-[18px] font-normal tracking-[0.2em] text-[#171715]">
            SERBIL STUDIO
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="flex h-10 w-10 items-center justify-center border border-[#171715]/15 text-[#171715] transition-colors hover:bg-[#EAE7E1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="mt-6 flex flex-col">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#171715]/10 py-4 font-serif text-2xl tracking-[0.04em] text-[#171715] transition-colors hover:text-[#8C6E3B]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </aside>
    </>
  );
}

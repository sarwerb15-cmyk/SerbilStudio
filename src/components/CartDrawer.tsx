import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import {
  CURRENCIES,
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  formatPrice,
  type CartItem,
  type CurrencyCode,
} from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  promoCode: string | null;
  onClose: () => void;
  onChangeQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onApplyPromo: (code: string) => void;
  onClearPromo: () => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  currency,
  promoCode,
  onClose,
  onChangeQty,
  onRemoveItem,
  onApplyPromo,
  onClearPromo,
  onCurrencyChange,
  onCheckout,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState(promoCode ?? '');

  useEffect(() => {
    setPromoInput(promoCode ?? '');
  }, [promoCode]);

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoCode === PROMO_CODE ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);
  const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || items.length === 0 ? 0 : FLAT_SHIPPING_FEE;
  const grandTotal = afterDiscount + shipping;
  const progressPct = Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-[#141414]/45 backdrop-blur-[3px] transition-opacity duration-200 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        aria-label="Shopping Bag"
        role="dialog"
        aria-modal="true"
        className={`fixed inset-y-0 right-0 z-50 flex w-[min(440px,100vw)] flex-col bg-[#FAF9F6] shadow-2xl transition-transform duration-300 ease-out ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#171715]/10 px-6 py-5">
          <div>
            <h2 className="font-serif text-[26px] font-normal leading-none tracking-[0.02em] text-[#171715]">
              Your Ritual Bag
            </h2>
            <p className="mt-1 font-mono text-[11px] text-[#6C6A64] tabular-nums">
              {items.reduce((sum, i) => sum + i.qty, 0)} items selected
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              aria-label="Select currency"
              value={currency}
              onChange={(e) => onCurrencyChange(e.target.value as CurrencyCode)}
              className="h-9 cursor-pointer border border-[#171715]/18 bg-transparent px-3 font-mono text-[11px] text-[#171715]"
            >
              {Object.values(CURRENCIES).map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close shopping bag"
              className="flex h-10 w-10 items-center justify-center border border-[#171715]/15 text-[#171715] transition-colors hover:bg-[#EAE7E1]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="border-b border-[#171715]/10 bg-[#EAE7E1]/75 px-6 py-3.5 text-[13px] text-[#4E4D49]">
          <div className="flex items-center justify-between gap-2">
            {remaining === 0 && items.length > 0 ? (
              <span className="font-medium text-[#171715]">
                Complimentary shipping unlocked.
              </span>
            ) : (
              <span>
                Add{' '}
                <strong className="font-medium text-[#171715] tabular-nums">
                  {formatPrice(remaining, currency)}
                </strong>{' '}
                more for complimentary shipping.
              </span>
            )}
            <span className="font-mono text-[11px] text-[#8C6E3B] tabular-nums">
              {Math.round(progressPct)}%
            </span>
          </div>
          <div className="mt-2 h-[3px] w-full overflow-hidden bg-[#171715]/10">
            <div
              className="h-full bg-[#B9975B] transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <p className="font-serif text-[26px] text-[#171715]">Your bag is quiet.</p>
              <p className="mt-2 max-w-[260px] text-sm font-light text-[#6C6A64]">
                Explore our six barrier-first essentials to build a calm daily ritual.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 h-11 border border-[#171715]/25 px-6 text-[12px] font-medium tracking-[0.14em] text-[#171715] transition-colors hover:bg-[#141414] hover:text-[#F4F2EE]"
              >
                EXPLORE COLLECTION
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#171715]/10">
              {items.map((item) => (
                <li key={item.key} className="grid grid-cols-[76px_1fr_auto] gap-4 py-4 first:pt-0">
                  <ProductVisual
                    name={item.name}
                    code={item.code}
                    backdrop={item.backdrop}
                    image={item.image}
                    vesselType={item.vesselType}
                    compact
                    className="h-20 w-[76px]"
                  />
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-[#8C6E3B]">
                      {item.code} · {item.size}
                    </div>
                    <h3 className="truncate font-serif text-[19px] font-normal leading-tight text-[#171715]">
                      {item.name}
                    </h3>
                    <div className="mt-2.5 flex items-center gap-3">
                      <div className="inline-flex h-8 items-center border border-[#171715]/15 bg-[#F4F2EE]">
                        <button
                          type="button"
                          onClick={() => onChangeQty(item.key, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#171715] hover:bg-[#EAE7E1]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[20px] text-center font-mono text-xs tabular-nums text-[#171715]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onChangeQty(item.key, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 items-center justify-center text-[#171715] hover:bg-[#EAE7E1]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="flex h-8 w-8 items-center justify-center text-[#6C6A64] transition-colors hover:bg-[#EAE7E1] hover:text-[#171715]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-mono text-[13px] font-medium tabular-nums text-[#171715]">
                    {formatPrice(item.price * item.qty, currency)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#171715]/10 bg-[#F4F2EE] px-6 py-5">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onApplyPromo(promoInput);
              }}
              className="mb-4 flex gap-2"
            >
              <input
                type="text"
                value={promoInput}
                onChange={(e) => setPromoInput(e.target.value)}
                placeholder="Promo code (SERBIL15)"
                aria-label="Promo code"
                className="h-10 min-w-0 flex-1 border border-[#171715]/20 bg-[#FAF9F6] px-4 text-[13px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
              />
              {promoCode ? (
                <button
                  type="button"
                  onClick={onClearPromo}
                  className="h-10 shrink-0 whitespace-nowrap border border-[#171715]/20 px-4 text-[11px] font-medium tracking-[0.12em] text-[#171715] transition-colors hover:bg-[#EAE7E1]"
                >
                  REMOVE
                </button>
              ) : (
                <button
                  type="submit"
                  className="h-10 shrink-0 whitespace-nowrap border border-[#171715]/25 px-5 text-[11px] font-medium tracking-[0.12em] text-[#171715] transition-colors hover:bg-[#141414] hover:text-[#F4F2EE]"
                >
                  APPLY
                </button>
              )}
            </form>

            <dl className="space-y-2 text-[13px] text-[#4E4D49]">
              <div className="flex justify-between">
                <dt>Subtotal</dt>
                <dd className="font-mono tabular-nums text-[#171715]">
                  {formatPrice(subtotal, currency)}
                </dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#8C6E3B]">
                  <dt>Discount ({PROMO_CODE})</dt>
                  <dd className="font-mono tabular-nums">−{formatPrice(discount, currency)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt>Shipping</dt>
                <dd className="font-mono tabular-nums text-[#171715]">
                  {shipping === 0 ? 'Complimentary' : formatPrice(shipping, currency)}
                </dd>
              </div>
              <div className="flex items-baseline justify-between border-t border-[#171715]/12 pt-3 text-[15px] font-medium text-[#171715]">
                <dt>Estimated Total</dt>
                <dd className="font-mono tabular-nums">{formatPrice(grandTotal, currency)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={onCheckout}
              className="mt-4 h-12 w-full bg-[#141414] text-[12px] font-medium tracking-[0.16em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

import { useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import {
  FLAT_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  PROMO_CODE,
  PROMO_DISCOUNT_RATE,
  formatPrice,
  type CartItem,
  type CurrencyCode,
} from '../data/catalog';

interface CheckoutModalProps {
  open: boolean;
  items: CartItem[];
  currency: CurrencyCode;
  promoCode: string | null;
  onClose: () => void;
  onOrderComplete: (orderRef: string) => void;
}

export function CheckoutModal({
  open,
  items,
  currency,
  promoCode,
  onClose,
  onOrderComplete,
}: CheckoutModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>(
    currency === 'PKR' ? 'cod' : 'card',
  );
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [confirmedTotal, setConfirmedTotal] = useState<string>('');

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = promoCode === PROMO_CODE ? subtotal * PROMO_DISCOUNT_RATE : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  const grandTotal = afterDiscount + shipping;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const ref = `SRB-${Math.floor(10000 + Math.random() * 89999)}`;
    setConfirmedTotal(formatPrice(grandTotal, currency));
    setConfirmedRef(ref);
    onOrderComplete(ref);
  };

  const handleResetClose = () => {
    setConfirmedRef(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-[3px]"
      onClick={handleResetClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
    >
      <div
        className="relative w-full max-w-[580px] max-h-[92vh] overflow-y-auto border border-[#171715]/15 bg-[#FAF9F6] p-7 shadow-2xl sm:p-9"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleResetClose}
          aria-label="Close checkout"
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center border border-[#171715]/15 text-[#171715] transition-colors hover:bg-[#EAE7E1]"
        >
          <X className="h-4 w-4" />
        </button>

        {confirmedRef ? (
          <div className="py-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center border border-[#B9975B] text-[#8C6E3B]">
              <Check className="h-6 w-6" />
            </div>
            <p className="mt-5 font-mono text-xs tracking-wider text-[#8C6E3B]">
              ORDER CONFIRMED · {confirmedRef}
            </p>
            <h2
              id="checkout-title"
              className="mt-2 font-serif text-[34px] font-normal leading-tight text-[#171715]"
            >
              Thank you for choosing Serbil Studio.
            </h2>
            <p className="mx-auto mt-3 max-w-[400px] text-sm font-light leading-relaxed text-[#4E4D49]">
              Your demo order for{' '}
              <strong className="font-medium text-[#171715] tabular-nums">{confirmedTotal}</strong>{' '}
              has been recorded with complimentary sample vials included.
            </p>
            <button
              type="button"
              onClick={handleResetClose}
              className="mt-8 h-11 bg-[#141414] px-8 text-[12px] font-medium tracking-[0.14em] text-[#F4F2EE] transition-colors hover:bg-[#8C6E3B]"
            >
              RETURN TO STUDIO
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-medium tracking-[0.22em] text-[#8C6E3B]">
              EXPRESS STUDIO CHECKOUT
            </p>
            <h2
              id="checkout-title"
              className="mt-1.5 font-serif text-[32px] font-normal leading-tight text-[#171715]"
            >
              Complete Your Order
            </h2>
            <p className="mt-1.5 text-[13px] font-light text-[#6C6A64]">
              Simulated storefront checkout — no real payment is processed. Total due:{' '}
              <strong className="font-mono font-medium tabular-nums text-[#171715]">
                {formatPrice(grandTotal, currency)}
              </strong>
              {shipping === 0 ? ' (complimentary shipping included)' : ''}.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <span className="mb-2 block text-[11px] font-medium tracking-[0.14em] text-[#4E4D49]">
                  PAYMENT METHOD
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`h-11 border text-[12px] font-medium tracking-[0.08em] transition-colors ${
                      paymentMethod === 'card'
                        ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                        : 'border-[#171715]/20 bg-[#F4F2EE] text-[#171715] hover:border-[#B9975B]'
                    }`}
                  >
                    Card (Demo)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`h-11 border text-[12px] font-medium tracking-[0.08em] transition-colors ${
                      paymentMethod === 'cod'
                        ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                        : 'border-[#171715]/20 bg-[#F4F2EE] text-[#171715] hover:border-[#B9975B]'
                    }`}
                  >
                    Cash on Delivery
                  </button>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full Name"
                  aria-label="Full Name"
                  className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  aria-label="Email Address"
                  className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
                />
              </div>

              <input
                type="tel"
                required={paymentMethod === 'cod'}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={
                  paymentMethod === 'cod'
                    ? 'Phone Number (required for Cash on Delivery)'
                    : 'Phone Number (optional)'
                }
                aria-label="Phone Number"
                className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
              />

              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Shipping Address"
                aria-label="Shipping Address"
                className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  aria-label="City"
                  className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
                />
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="Postal Code"
                  aria-label="Postal Code"
                  className="h-11 w-full border border-[#171715]/20 bg-[#F4F2EE] px-3.5 text-[14px] text-[#171715] placeholder:text-[#6C6A64] focus:border-[#B9975B]"
                />
              </div>

              <button
                type="submit"
                className="mt-2 h-12 w-full bg-[#141414] text-[12px] font-medium tracking-[0.16em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
              >
                PLACE DEMO ORDER — {formatPrice(grandTotal, currency)}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

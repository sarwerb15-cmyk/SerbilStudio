import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { formatPrice, type CurrencyCode, type Product, type ProductSize } from '../data/catalog';
import { ProductVisual } from './ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  currency: CurrencyCode;
  onClose: () => void;
  onAddToCart: (product: Product, size: ProductSize) => void;
}

export function QuickViewModal({
  product,
  currency,
  onClose,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);

  useEffect(() => {
    setSelectedSize(product ? product.sizes[0] : null);
  }, [product]);

  if (!product || !selectedSize) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-[3px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="quick-view-title"
    >
      <div
        className="relative grid w-full max-w-[820px] max-h-[90vh] overflow-y-auto border border-[#171715]/15 bg-[#FAF9F6] shadow-2xl md:grid-cols-[0.95fr_1.05fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center border border-[#171715]/15 bg-[#FAF9F6]/90 text-[#171715] transition-colors hover:bg-[#EAE7E1]"
        >
          <X className="h-4 w-4" />
        </button>

        <div
          className="flex items-center justify-center"
          style={{ backgroundColor: product.backdrop }}
        >
          <ProductVisual
            name={product.name}
            code={product.code}
            backdrop={product.backdrop}
            image={product.image}
            vesselType={product.vesselType}
            className="aspect-[4/3] w-full"
          />
        </div>

        <div className="flex flex-col justify-between p-7 sm:p-9">
          <div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-[#8C6E3B]">
              <span>{product.code}</span>
              <span aria-hidden="true">·</span>
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>{product.schedule}</span>
            </div>

            <h2
              id="quick-view-title"
              className="mt-2 font-serif text-[32px] font-normal leading-[1.08] tracking-[0.01em] text-[#171715]"
            >
              {product.name}
            </h2>

            <div className="mt-2 font-mono text-[17px] font-medium tabular-nums text-[#171715]">
              {formatPrice(selectedSize.price, currency)}
            </div>

            <p className="mt-4 text-[14px] font-light leading-relaxed text-[#4E4D49]">
              {product.short}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-[#171715]/10 pt-4 text-[13px]">
              <div className="flex gap-2">
                <dt className="shrink-0 font-medium text-[#171715]">Skin types:</dt>
                <dd className="text-[#4E4D49]">{product.skinTypes}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="shrink-0 font-medium text-[#171715]">Key actives:</dt>
                <dd className="text-[#4E4D49]">{product.actives.join(' · ')}</dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-[#171715]/10 bg-[#EAE7E1]/65 px-4 py-3 text-[13px] font-light leading-relaxed text-[#4E4D49]">
              <span className="font-medium text-[#171715]">How to use: </span>
              {product.usage}
            </div>

            <div className="mt-5">
              <span className="block text-[11px] font-medium tracking-[0.14em] text-[#6C6A64]">
                SELECT VOLUME
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = size.label === selectedSize.label;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 border px-5 font-mono text-xs transition-colors ${
                        active
                          ? 'border-[#141414] bg-[#141414] text-[#F4F2EE]'
                          : 'border-[#171715]/20 bg-transparent text-[#171715] hover:border-[#B9975B]'
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product, selectedSize);
              onClose();
            }}
            className="mt-7 h-12 w-full bg-[#141414] text-[12px] font-medium tracking-[0.16em] text-[#F4F2EE] transition-colors duration-200 hover:bg-[#8C6E3B]"
          >
            ADD TO BAG — {formatPrice(selectedSize.price, currency)}
          </button>
        </div>
      </div>
    </div>
  );
}

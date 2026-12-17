import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { FramedPoster } from '../components/FramedPoster';
import { TiltPosterCard } from '../components/TiltPosterCard';
import { useStore } from '../context/StoreContext';
import { SIZE_SPECS, STORE_INFO } from '../data/catalog';
import type { PosterSize } from '../types/store';
import { formatPkr } from '../utils/commerce';

const SIZES: PosterSize[] = ['A4', 'A3', 'A2'];

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { posters, addToCart } = useStore();
  const [selectedSize, setSelectedSize] = useState<PosterSize>('A4');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize('A4');
    setQuantity(1);
    setJustAdded(false);
  }, [id]);

  const poster = useMemo(() => posters.find((p) => p.id === id), [posters, id]);

  const relatedPosters = useMemo(() => {
    if (!poster) return [];
    const sameCategory = posters.filter(
      (p) => p.id !== poster.id && p.category === poster.category,
    );
    const others = posters.filter(
      (p) => p.id !== poster.id && p.category !== poster.category,
    );
    return [...sameCategory, ...others].slice(0, 3);
  }, [posters, poster]);

  if (!poster) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Poster not found
        </h1>
        <p className="mt-3 text-sm text-[#9CA3AF]">
          This edition may have been removed from the catalog.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex h-11 items-center gap-2 rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Shop
        </Link>
      </div>
    );
  }

  const unitPrice = poster.prices[selectedSize];
  const lineTotal = unitPrice * quantity;
  const activeSpec = SIZE_SPECS[selectedSize];

  const handleAddToCart = () => {
    addToCart(poster, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 2600);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[#9CA3AF] sm:text-sm">
        <Link to="/shop" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Shop
        </Link>
        <span aria-hidden="true" className="text-white/25">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(poster.category)}`}
          className="transition-colors hover:text-white"
        >
          {poster.category}
        </Link>
        <span aria-hidden="true" className="text-white/25">/</span>
        <span className="truncate text-white">{poster.title}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Large framed poster preview */}
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="relative flex items-center justify-center rounded-2xl border border-white/[0.08] bg-[#12121A] px-6 py-10 sm:px-12 sm:py-14">
            <div className="w-full max-w-[380px]">
              <FramedPoster
                imageUrl={poster.imageUrl}
                title={poster.title}
                category={poster.category}
                quoteOverlay={poster.quoteOverlay}
                size="lg"
                eager
              />
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[#9CA3AF]">
            Shown inside our standard matte-black frame with protective clear acrylic ·{' '}
            {activeSpec.dimensions}
          </p>
        </div>

        {/* Right: Contiguous purchase module */}
        <div className="lg:col-span-6">
          <p className="text-xs font-medium tracking-wide text-[#00B4FF] sm:text-sm">
            {poster.category}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {poster.title}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <p
              data-testid="product-price"
              className="font-display text-2xl font-bold text-white tabular-nums sm:text-3xl"
            >
              {formatPkr(unitPrice)}
            </p>
            <span className="text-xs text-[#9CA3AF] sm:text-sm">
              Framed · {selectedSize} size
            </span>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#D1D5DB] sm:text-base">
            {poster.description}
          </p>

          {/* Size Selector */}
          <div className="mt-8 border-t border-white/[0.08] pt-6">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-white">
                Select Frame Size
              </span>
              <span className="text-xs text-[#9CA3AF]">{activeSpec.dimensions}</span>
            </div>

            <div
              role="radiogroup"
              aria-label="Poster frame size"
              className="mt-3 grid grid-cols-3 gap-3"
            >
              {SIZES.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedSize(size)}
                    className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] sm:p-4 ${
                      active
                        ? 'border-[#00B4FF] bg-[#00B4FF]/10 text-white'
                        : 'border-white/[0.1] bg-[#12121A] text-[#D1D5DB] hover:border-white/25'
                    }`}
                  >
                    <span className="font-display text-base font-bold text-white">
                      {size}
                    </span>
                    <span
                      className={`mt-1 text-sm font-medium tabular-nums ${
                        active ? 'text-[#00B4FF]' : 'text-[#9CA3AF]'
                      }`}
                    >
                      {formatPkr(poster.prices[size])}
                    </span>
                  </button>
                );
              })}
            </div>
            <p className="mt-2.5 text-xs text-[#9CA3AF]">{activeSpec.hint}</p>
          </div>

          {/* Quantity Selector */}
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
            <span className="font-display text-sm font-semibold text-white">
              Quantity
            </span>
            <div className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#12121A]">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-[#00B4FF] disabled:opacity-35"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span
                data-testid="product-quantity"
                className="min-w-[2.5rem] text-center text-sm font-semibold text-white tabular-nums"
              >
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                disabled={quantity >= 20}
                aria-label="Increase quantity"
                className="inline-flex h-11 w-11 items-center justify-center text-white transition-colors hover:text-[#00B4FF] disabled:opacity-35"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Primary Add to Cart CTA */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleAddToCart}
              className="vault-btn-glow inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#00B4FF] px-6 text-sm font-semibold text-[#051018] whitespace-nowrap transition-colors duration-150 hover:bg-[#29C2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F]"
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" aria-hidden="true" />
                  Added to Cart
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add to Cart — {formatPkr(lineTotal)}
                </>
              )}
            </button>
            {justAdded ? (
              <Link
                to="/cart"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-white/[0.15] bg-[#12121A] px-5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:border-[#00B4FF]/60 hover:text-[#00B4FF]"
              >
                View Cart
              </Link>
            ) : null}
          </div>

          {justAdded ? (
            <p
              role="status"
              aria-live="polite"
              className="mt-3 text-xs font-medium text-[#00B4FF]"
            >
              Added {quantity} × {poster.title} ({selectedSize}) to your cart.
            </p>
          ) : null}

          {/* Clean framing & delivery notes */}
          <dl className="mt-8 divide-y divide-white/[0.06] border-y border-white/[0.06] text-sm">
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-[#9CA3AF]">Frame finish</dt>
              <dd className="text-right text-white">Matte black fiberwood + clear acrylic</dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-[#9CA3AF]">Paper stock</dt>
              <dd className="text-right text-white">260gsm archival luster print</dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-[#9CA3AF]">Delivery across Pakistan</dt>
              <dd className="text-right text-white tabular-nums">
                Flat {formatPkr(STORE_INFO.deliveryCharge)} · 2–5 working days
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-3.5">
              <dt className="text-[#9CA3AF]">Payment</dt>
              <dd className="text-right text-white">Cash on Delivery</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Related Editions */}
      {relatedPosters.length > 0 ? (
        <section className="mt-20 border-t border-white/[0.08] pt-14">
          <h2 className="font-display text-2xl font-bold tracking-tight text-white">
            More from the Vault
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedPosters.map((item) => (
              <TiltPosterCard key={item.id} poster={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

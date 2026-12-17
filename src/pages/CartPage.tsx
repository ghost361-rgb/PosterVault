import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { FramedPoster } from '../components/FramedPoster';
import { useStore } from '../context/StoreContext';
import { DELIVERY_CHARGE_PKR, formatPkr } from '../utils/commerce';

export function CartPage() {
  const { cart, cartTotals, updateCartQuantity, removeFromCart } = useStore();

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-28">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/[0.1] bg-[#12121A] text-[#9CA3AF]">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-white sm:text-3xl">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-[#9CA3AF] sm:text-base">
          Browse our framed poster collections and pick a size to get started.
        </p>
        <Link
          to="/shop"
          className="vault-btn-glow mt-8 inline-flex h-12 items-center gap-2 rounded-lg bg-[#00B4FF] px-6 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
        >
          Shop Posters
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="border-b border-white/[0.08] pb-6">
        <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Your Cart
        </h1>
        <p className="mt-1.5 text-sm text-[#9CA3AF] tabular-nums">
          {cartTotals.itemCount} {cartTotals.itemCount === 1 ? 'framed poster' : 'framed posters'} ready for checkout
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Line items */}
        <ul
          aria-label="Cart items"
          className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#12121A] lg:col-span-8"
        >
          {cart.map((item) => {
            const lineTotal = item.unitPrice * item.quantity;
            return (
              <li
                key={`${item.posterId}-${item.size}`}
                className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
              >
                <Link
                  to={`/product/${item.posterId}`}
                  className="w-24 shrink-0 sm:w-28 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] rounded-sm"
                >
                  <FramedPoster
                    imageUrl={item.imageUrl}
                    title={item.title}
                    category={item.category}
                    quoteOverlay={item.quoteOverlay}
                    size="sm"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <p className="text-xs text-[#9CA3AF]">{item.category}</p>
                    <Link
                      to={`/product/${item.posterId}`}
                      className="mt-0.5 block font-display text-base font-semibold text-white transition-colors hover:text-[#00B4FF] sm:text-lg"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-xs text-[#9CA3AF] tabular-nums sm:text-sm">
                      Size: <span className="font-medium text-white">{item.size}</span>
                      <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                      {formatPkr(item.unitPrice)} each
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                    <div className="inline-flex items-center rounded-lg border border-white/[0.12] bg-[#0A0A0F]">
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.posterId, item.size, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.title} ${item.size}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#00B4FF]"
                      >
                        <Minus className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2.25rem] text-center text-sm font-semibold text-white tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateCartQuantity(item.posterId, item.size, item.quantity + 1)
                        }
                        disabled={item.quantity >= 20}
                        aria-label={`Increase quantity of ${item.title} ${item.size}`}
                        className="inline-flex h-10 w-10 items-center justify-center text-white transition-colors hover:text-[#00B4FF] disabled:opacity-35"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="min-w-[5.5rem] text-right font-display text-base font-bold text-white tabular-nums">
                        {formatPkr(lineTotal)}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.posterId, item.size)}
                        aria-label={`Remove ${item.title} ${item.size} from cart`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#9CA3AF] transition-colors hover:bg-white/[0.06] hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Order Summary */}
        <aside className="rounded-xl border border-white/[0.08] bg-[#12121A] p-6 lg:sticky lg:top-24 lg:col-span-4">
          <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>

          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex items-center justify-between text-[#D1D5DB]">
              <dt>Subtotal</dt>
              <dd data-testid="cart-subtotal" className="font-medium text-white tabular-nums">
                {formatPkr(cartTotals.subtotal)}
              </dd>
            </div>
            <div className="flex items-center justify-between text-[#D1D5DB]">
              <dt>Delivery Charge</dt>
              <dd data-testid="cart-delivery" className="font-medium text-white tabular-nums">
                {formatPkr(DELIVERY_CHARGE_PKR)}
              </dd>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.08] pt-4 text-base">
              <dt className="font-display font-semibold text-white">Grand Total</dt>
              <dd
                data-testid="cart-total"
                className="font-display text-xl font-bold text-[#00B4FF] tabular-nums"
              >
                {formatPkr(cartTotals.grandTotal)}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs text-[#9CA3AF]">
            Cash on Delivery available across Pakistan. Pay when your order arrives.
          </p>

          <Link
            to="/checkout"
            className="vault-btn-glow mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#00B4FF] px-6 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121A]"
          >
            Proceed to Checkout
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            to="/shop"
            className="mt-3 inline-flex h-10 w-full items-center justify-center text-xs font-medium text-[#9CA3AF] transition-colors hover:text-white"
          >
            Continue Shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}

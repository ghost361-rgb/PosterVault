import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Banknote, Lock } from 'lucide-react';
import { FramedPoster } from '../components/FramedPoster';
import { useStore } from '../context/StoreContext';
import type { CheckoutFormErrors, CheckoutFormValues } from '../types/store';
import {
  DELIVERY_CHARGE_PKR,
  formatPkr,
  validateCheckoutForm,
  validatePakistaniPhone,
} from '../utils/commerce';

const INITIAL_VALUES: CheckoutFormValues = {
  fullName: '',
  phone: '',
  address: '',
  city: '',
  notes: '',
};

export function CheckoutPage() {
  const { cart, cartTotals, placeOrder } = useStore();
  const navigate = useNavigate();
  const [values, setValues] = useState<CheckoutFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CheckoutFormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
          Nothing to check out yet
        </h1>
        <p className="mt-2 text-sm text-[#9CA3AF]">
          Add at least one framed poster to your cart before placing an order.
        </p>
        <Link
          to="/shop"
          className="mt-8 inline-flex h-11 items-center rounded-lg bg-[#00B4FF] px-6 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
        >
          Browse Posters
        </Link>
      </div>
    );
  }

  const updateField = (field: keyof CheckoutFormValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handlePhoneBlur = () => {
    if (!values.phone.trim()) return;
    const check = validatePakistaniPhone(values.phone);
    if (!check.valid && check.error) {
      setErrors((prev) => ({ ...prev, phone: check.error }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCheckoutForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstKey = Object.keys(validationErrors)[0];
      const firstEl = document.getElementById(`checkout-${firstKey}`);
      firstEl?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const order = await placeOrder(values);
      navigate(`/order-confirmation/${encodeURIComponent(order.orderNumber)}`, {
        replace: true,
        state: { order },
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-xs text-[#9CA3AF] transition-colors hover:text-white sm:text-sm"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Cart
      </Link>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        Checkout
      </h1>
      <p className="mt-1.5 text-sm text-[#9CA3AF]">
        Enter your delivery details. We confirm every order on WhatsApp before dispatch.
      </p>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-6 rounded-xl border border-white/[0.08] bg-[#12121A] p-5 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-display text-lg font-bold text-white">Delivery Details</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Full Name */}
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-fullName"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                Full Name <span className="text-[#00B4FF]">*</span>
              </label>
              <input
                id="checkout-fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'checkout-fullName-error' : undefined}
                placeholder="e.g. Hamza Tariq"
                className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0A0A0F] px-3.5 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:ring-2 ${
                  errors.fullName
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/25'
                    : 'border-white/[0.12] focus:border-[#00B4FF] focus:ring-[#00B4FF]/25'
                }`}
              />
              {errors.fullName ? (
                <p
                  id="checkout-fullName-error"
                  role="alert"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {errors.fullName}
                </p>
              ) : null}
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="checkout-phone"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                Phone Number (WhatsApp) <span className="text-[#00B4FF]">*</span>
              </label>
              <input
                id="checkout-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                onBlur={handlePhoneBlur}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'checkout-phone-error' : 'checkout-phone-hint'}
                placeholder="0300 1234567"
                className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0A0A0F] px-3.5 text-sm text-white placeholder:text-[#6B7280] tabular-nums focus:outline-none focus:ring-2 ${
                  errors.phone
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/25'
                    : 'border-white/[0.12] focus:border-[#00B4FF] focus:ring-[#00B4FF]/25'
                }`}
              />
              {errors.phone ? (
                <p
                  id="checkout-phone-error"
                  role="alert"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {errors.phone}
                </p>
              ) : (
                <p id="checkout-phone-hint" className="mt-1.5 text-xs text-[#9CA3AF]">
                  Format: 03XX XXXXXXX or +92 3XX XXXXXXX
                </p>
              )}
            </div>

            {/* City */}
            <div>
              <label
                htmlFor="checkout-city"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                City <span className="text-[#00B4FF]">*</span>
              </label>
              <input
                id="checkout-city"
                name="city"
                type="text"
                autoComplete="address-level2"
                value={values.city}
                onChange={(e) => updateField('city', e.target.value)}
                aria-invalid={Boolean(errors.city)}
                aria-describedby={errors.city ? 'checkout-city-error' : undefined}
                placeholder="e.g. Gujranwala, Lahore, Karachi"
                className={`mt-1.5 h-11 w-full rounded-lg border bg-[#0A0A0F] px-3.5 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:ring-2 ${
                  errors.city
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/25'
                    : 'border-white/[0.12] focus:border-[#00B4FF] focus:ring-[#00B4FF]/25'
                }`}
              />
              {errors.city ? (
                <p
                  id="checkout-city-error"
                  role="alert"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {errors.city}
                </p>
              ) : null}
            </div>

            {/* Full Address */}
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-address"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                Full Address <span className="text-[#00B4FF]">*</span>
              </label>
              <textarea
                id="checkout-address"
                name="address"
                rows={3}
                autoComplete="street-address"
                value={values.address}
                onChange={(e) => updateField('address', e.target.value)}
                aria-invalid={Boolean(errors.address)}
                aria-describedby={errors.address ? 'checkout-address-error' : undefined}
                placeholder="House / flat number, street, block or sector, nearby landmark"
                className={`mt-1.5 w-full rounded-lg border bg-[#0A0A0F] px-3.5 py-2.5 text-sm text-white placeholder:text-[#6B7280] focus:outline-none focus:ring-2 ${
                  errors.address
                    ? 'border-red-500/80 focus:border-red-400 focus:ring-red-500/25'
                    : 'border-white/[0.12] focus:border-[#00B4FF] focus:ring-[#00B4FF]/25'
                }`}
              />
              {errors.address ? (
                <p
                  id="checkout-address-error"
                  role="alert"
                  className="mt-1.5 text-xs text-red-400"
                >
                  {errors.address}
                </p>
              ) : null}
            </div>

            {/* Optional Notes */}
            <div className="sm:col-span-2">
              <label
                htmlFor="checkout-notes"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                Optional Notes
              </label>
              <input
                id="checkout-notes"
                name="notes"
                type="text"
                value={values.notes}
                onChange={(e) => updateField('notes', e.target.value)}
                placeholder="Delivery timing preference or gift instructions (optional)"
                className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#00B4FF] focus:outline-none focus:ring-2 focus:ring-[#00B4FF]/25"
              />
            </div>
          </div>

          {/* Payment Method: Cash on Delivery Only */}
          <div className="border-t border-white/[0.08] pt-6">
            <h2 className="font-display text-lg font-bold text-white">Payment Method</h2>
            <div className="mt-3 flex items-start gap-3.5 rounded-xl border border-[#00B4FF]/50 bg-[#00B4FF]/[0.07] p-4">
              <Banknote
                className="mt-0.5 h-5 w-5 shrink-0 text-[#00B4FF]"
                aria-hidden="true"
              />
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  Cash on Delivery
                </p>
                <p className="mt-0.5 text-sm text-[#D1D5DB]">
                  Pay when your order arrives.
                </p>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="vault-btn-glow inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#00B4FF] px-6 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121A]"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            {submitting
              ? 'Placing Order...'
              : `Place Order — ${formatPkr(cartTotals.grandTotal)}`}
          </button>
        </form>

        {/* Order Summary */}
        <aside className="rounded-xl border border-white/[0.08] bg-[#12121A] p-6 lg:sticky lg:top-24 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-white">Order Summary</h2>

          <ul className="mt-5 divide-y divide-white/[0.06]">
            {cart.map((item) => (
              <li
                key={`${item.posterId}-${item.size}`}
                className="flex items-center gap-4 py-3.5 first:pt-0"
              >
                <div className="w-14 shrink-0">
                  <FramedPoster
                    imageUrl={item.imageUrl}
                    title={item.title}
                    category={item.category}
                    quoteOverlay={item.quoteOverlay}
                    size="sm"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{item.title}</p>
                  <p className="text-xs text-[#9CA3AF] tabular-nums">
                    {item.size} × {item.quantity}
                  </p>
                </div>
                <span className="text-sm font-semibold text-white tabular-nums whitespace-nowrap">
                  {formatPkr(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-5 space-y-3 border-t border-white/[0.08] pt-5 text-sm">
            <div className="flex justify-between text-[#D1D5DB]">
              <dt>Subtotal</dt>
              <dd className="font-medium text-white tabular-nums">
                {formatPkr(cartTotals.subtotal)}
              </dd>
            </div>
            <div className="flex justify-between text-[#D1D5DB]">
              <dt>Delivery Charge</dt>
              <dd className="font-medium text-white tabular-nums">
                {formatPkr(DELIVERY_CHARGE_PKR)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-white/[0.08] pt-4 text-base">
              <dt className="font-display font-semibold text-white">Total Payable (COD)</dt>
              <dd
                data-testid="checkout-total"
                className="font-display text-xl font-bold text-[#00B4FF] tabular-nums"
              >
                {formatPkr(cartTotals.grandTotal)}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}

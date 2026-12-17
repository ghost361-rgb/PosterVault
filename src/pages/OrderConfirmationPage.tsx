import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { STORE_INFO } from '../data/catalog';
import type { Order } from '../types/store';
import { buildWhatsAppOrderUrl, formatOrderDate, formatPkr } from '../utils/commerce';

export function OrderConfirmationPage() {
  const { orderNumber = '' } = useParams<{ orderNumber: string }>();
  const location = useLocation();
  const { getOrderByNumber } = useStore();

  const stateOrder = (location.state as { order?: Order } | null)?.order;
  const order = stateOrder ?? getOrderByNumber(orderNumber);

  const resolvedNumber = order?.orderNumber || orderNumber || 'PV-1001';
  const whatsappUrl = buildWhatsAppOrderUrl(
    resolvedNumber,
    order?.customerName,
    order?.total,
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
      <div className="rounded-2xl border border-white/[0.08] bg-[#12121A] p-6 sm:p-10">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00B4FF]/15 text-[#00B4FF]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-[#9CA3AF]">Order received</p>
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Thank you for your order
            </h1>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-white/[0.08] bg-[#0A0A0F] px-5 py-4">
          <span className="text-xs font-medium text-[#9CA3AF] sm:text-sm">
            Order Number
          </span>
          <span
            data-testid="confirmation-order-number"
            className="font-display text-2xl font-extrabold tracking-wide text-[#00B4FF] tabular-nums"
          >
            {resolvedNumber}
          </span>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#E5E7EB] sm:text-base">
          We will contact you shortly on WhatsApp to confirm your order and address before we
          begin framing it in Gujranwala. Payment is collected in cash when your parcel
          arrives.
        </p>

        {order ? (
          <div className="mt-8 space-y-6 border-t border-white/[0.08] pt-6">
            <div className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#9CA3AF]">Customer</p>
                <p className="mt-0.5 font-medium text-white">{order.customerName}</p>
                <p className="text-[#D1D5DB] tabular-nums">{order.phone}</p>
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Delivering to</p>
                <p className="mt-0.5 font-medium text-white">{order.city}</p>
                <p className="text-[#D1D5DB]">{order.address}</p>
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Order Date</p>
                <p className="mt-0.5 text-white tabular-nums">
                  {formatOrderDate(order.createdAt)}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#9CA3AF]">Payment Method</p>
                <p className="mt-0.5 text-white">{order.paymentMethod}</p>
              </div>
            </div>

            {order.notes ? (
              <div className="text-sm">
                <p className="text-xs text-[#9CA3AF]">Notes</p>
                <p className="mt-0.5 text-[#D1D5DB]">{order.notes}</p>
              </div>
            ) : null}

            <div className="border-t border-white/[0.08] pt-5">
              <h2 className="font-display text-sm font-semibold text-white">
                Order Summary
              </h2>
              <ul className="mt-3 divide-y divide-white/[0.06] text-sm">
                {order.items.map((item, idx) => (
                  <li
                    key={`${item.posterId}-${item.size}-${idx}`}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <span className="text-[#E5E7EB]">
                      {item.title}{' '}
                      <span className="text-[#9CA3AF] tabular-nums">
                        ({item.size} × {item.quantity})
                      </span>
                    </span>
                    <span className="font-medium text-white tabular-nums whitespace-nowrap">
                      {formatPkr(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-2 border-t border-white/[0.08] pt-4 text-sm">
                <div className="flex justify-between text-[#9CA3AF]">
                  <dt>Subtotal</dt>
                  <dd className="text-white tabular-nums">{formatPkr(order.subtotal)}</dd>
                </div>
                <div className="flex justify-between text-[#9CA3AF]">
                  <dt>Delivery Charge</dt>
                  <dd className="text-white tabular-nums">
                    {formatPkr(order.deliveryCharge)}
                  </dd>
                </div>
                <div className="flex justify-between pt-2 text-base font-semibold">
                  <dt className="font-display text-white">Grand Total</dt>
                  <dd className="font-display text-lg font-bold text-[#00B4FF] tabular-nums">
                    {formatPkr(order.total)}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        ) : (
          <p className="mt-6 rounded-lg border border-white/[0.08] bg-[#0A0A0F] p-4 text-xs text-[#9CA3AF]">
            Order details for {resolvedNumber} are not stored on this browser. Message us on
            WhatsApp with your order number if you need a copy of your receipt.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="whatsapp-confirm-link"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 text-sm font-semibold text-[#041B0D] transition-colors hover:bg-[#2EE070] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#12121A]"
          >
            <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
            Message on WhatsApp ({resolvedNumber})
          </a>
          <Link
            to="/shop"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-white/[0.14] bg-[#0A0A0F] px-6 text-sm font-semibold text-white transition-colors hover:border-[#00B4FF]/60 hover:text-[#00B4FF]"
          >
            Continue Shopping
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <p className="mt-3 text-center text-xs text-[#9CA3AF] sm:text-left">
          WhatsApp {STORE_INFO.whatsappDisplay} — {STORE_INFO.whatsappNote}.
        </p>
      </div>
    </div>
  );
}

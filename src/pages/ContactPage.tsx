import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export function ContactPage() {
  const directOrderUrl = `${STORE_INFO.whatsappUrl}?text=${encodeURIComponent(
    'Assalam-o-Alaikum PosterVault! I would like to place an order for a framed poster.',
  )}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium text-[#00B4FF] sm:text-sm">Contact PosterVault</p>
        <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Order directly or ask a question
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#9CA3AF] sm:text-base">
          Prefer not to use the checkout form? You can also order any poster directly by
          messaging us on WhatsApp or sending us an email with the poster title, preferred
          size (A4, A3, or A2), your name, phone number, city, and delivery address.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* WhatsApp */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12121A] p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#25D366]">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-base font-bold text-white">WhatsApp</h2>
            <p className="mt-2 font-display text-lg font-semibold text-white tabular-nums">
              {STORE_INFO.whatsappDisplay}
            </p>
            <p className="mt-1.5 text-xs font-medium text-[#00B4FF]">
              {STORE_INFO.whatsappNote}
            </p>
          </div>
          <a
            href={directOrderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-[#25D366] px-4 text-sm font-semibold text-[#041B0D] transition-colors hover:bg-[#2EE070]"
          >
            Message on WhatsApp
          </a>
        </div>

        {/* Email */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12121A] p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#00B4FF]/15 text-[#00B4FF]">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-base font-bold text-white">Email</h2>
            <p className="mt-2 break-all text-base font-semibold text-white">
              {STORE_INFO.email}
            </p>
            <p className="mt-1.5 text-xs text-[#9CA3AF]">
              Send direct orders, bulk requests, or framing inquiries.
            </p>
          </div>
          <a
            href={`mailto:${STORE_INFO.email}?subject=${encodeURIComponent('PosterVault Order Inquiry')}`}
            className="mt-6 inline-flex h-11 items-center justify-center rounded-lg border border-white/[0.14] bg-[#0A0A0F] px-4 text-sm font-semibold text-white transition-colors hover:border-[#00B4FF]/60 hover:text-[#00B4FF]"
          >
            Send an Email
          </a>
        </div>

        {/* Location */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12121A] p-6">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-white/[0.06] text-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-5 font-display text-base font-bold text-white">Location</h2>
            <p className="mt-2 text-base font-semibold text-white">{STORE_INFO.city}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9CA3AF]">
              Every poster is printed and framed at our Gujranwala studio and dispatched
              nationwide via courier with Cash on Delivery (flat Rs 300).
            </p>
          </div>
          <p className="mt-6 border-t border-white/[0.06] pt-4 text-xs text-[#9CA3AF]">
            Delivering across Punjab, Sindh, KPK, Balochistan, and Islamabad.
          </p>
        </div>
      </div>

      <section className="mt-12 rounded-xl border border-white/[0.08] bg-[#12121A] p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-white">
          Quick guide to ordering via WhatsApp or Email
        </h2>
        <ol className="mt-4 grid grid-cols-1 gap-4 text-sm text-[#D1D5DB] sm:grid-cols-3">
          <li>
            <span className="font-display font-semibold text-[#00B4FF]">1. Pick your print</span>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              Share the poster title (or screenshot) and your desired size: A4 (Rs 1,500), A3
              (Rs 2,200), or A2 (Rs 3,200).
            </p>
          </li>
          <li>
            <span className="font-display font-semibold text-[#00B4FF]">2. Share details</span>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              Include your full name, active mobile number, city, and complete street address.
            </p>
          </li>
          <li>
            <span className="font-display font-semibold text-[#00B4FF]">3. Pay on delivery</span>
            <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
              We confirm your order total including Rs 300 delivery and ship it straight to
              your door.
            </p>
          </li>
        </ol>
      </section>
    </div>
  );
}

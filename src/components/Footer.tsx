import { Link } from 'react-router-dom';
import { CATEGORIES, STORE_INFO } from '../data/catalog';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#08080D]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand & direct ordering note */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-xl font-extrabold tracking-tight text-white"
            >
              Poster<span className="text-[#00B4FF]">Vault</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#9CA3AF]">
              Framed wall art crafted in {STORE_INFO.city} and delivered across Pakistan with
              Cash on Delivery. You can also place your order directly by messaging us on
              WhatsApp or emailing us.
            </p>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-semibold text-white">Collections</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#9CA3AF]">
              {CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(category)}`}
                    className="transition-colors hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & pages */}
          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-semibold text-white">
              Order & Support
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-xs text-[#9CA3AF]">WhatsApp</dt>
                <dd className="mt-0.5">
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-white tabular-nums transition-colors hover:text-[#00B4FF]"
                  >
                    {STORE_INFO.whatsappDisplay}
                  </a>
                  <span className="block text-xs text-[#9CA3AF]">
                    {STORE_INFO.whatsappNote}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#9CA3AF]">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    className="font-medium text-white transition-colors hover:text-[#00B4FF]"
                  >
                    {STORE_INFO.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#9CA3AF]">Studio</dt>
                <dd className="mt-0.5 text-white">{STORE_INFO.city}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {STORE_INFO.name} · {STORE_INFO.city}
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/shop" className="transition-colors hover:text-white">
              Shop
            </Link>
            <Link to="/cart" className="transition-colors hover:text-white">
              Cart
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
            <Link to="/admin" className="transition-colors hover:text-white">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

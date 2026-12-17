import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/shop', label: 'Shop', end: false },
  { to: '/contact', label: 'Contact', end: false },
  { to: '/admin', label: 'Admin', end: false },
];

export function Navbar() {
  const { cartTotals } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-white/[0.08] bg-[#0A0A0F]/95">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] rounded-sm sm:text-xl"
        >
          Poster<span className="text-[#00B4FF]">Vault</span>
        </Link>

        {/* Zone 2: Clean single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] rounded-sm ${
                  isActive
                    ? 'text-white after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-[#00B4FF]'
                    : 'text-[#9CA3AF] hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action (Cart) + mobile drawer toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/cart"
            onClick={() => setMobileOpen(false)}
            aria-label={`Shopping cart with ${cartTotals.itemCount} items`}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#12121A] px-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#00B4FF]/60 hover:text-[#00B4FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cart</span>
            <span
              data-testid="nav-cart-count"
              className={`tabular-nums font-semibold ${
                cartTotals.itemCount > 0 ? 'text-[#00B4FF]' : 'text-[#9CA3AF]'
              }`}
            >
              ({cartTotals.itemCount})
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.1] bg-[#12121A] text-white transition-colors hover:border-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4FF] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-b border-white/[0.08] bg-[#0E0E15] px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#171722] text-[#00B4FF]'
                      : 'text-[#E5E7EB] hover:bg-white/[0.04]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}

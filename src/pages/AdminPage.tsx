import { useMemo, useState, type FormEvent } from 'react';
import { Lock, LogOut, Pencil, Plus, Trash2 } from 'lucide-react';
import { AdminPosterModal } from '../components/AdminPosterModal';
import { FramedPoster } from '../components/FramedPoster';
import { useStore } from '../context/StoreContext';
import {
  getExpectedAdminPassword,
  isAdminUnlocked,
  setAdminUnlocked,
} from '../lib/storage';
import type { OrderStatus, Poster } from '../types/store';
import { formatOrderDate, formatPkr } from '../utils/commerce';

const ORDER_STATUSES: OrderStatus[] = ['Pending', 'Confirmed', 'Delivered', 'Cancelled'];

const STATUS_TEXT_CLASS: Record<OrderStatus, string> = {
  Pending: 'text-amber-300',
  Confirmed: 'text-[#00B4FF]',
  Delivered: 'text-emerald-300',
  Cancelled: 'text-red-300',
};

export function AdminPage() {
  const { posters, orders, updateOrderStatus, savePoster, deletePoster } = useStore();
  const [unlocked, setUnlocked] = useState(() => isAdminUnlocked());
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'orders' | 'posters'>('orders');
  const [editingPoster, setEditingPoster] = useState<Poster | null | undefined>(undefined);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const revenue = useMemo(
    () =>
      orders
        .filter((o) => o.status !== 'Cancelled')
        .reduce((sum, o) => sum + o.total, 0),
    [orders],
  );

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (password === getExpectedAdminPassword()) {
      setAdminUnlocked(true);
      setUnlocked(true);
      setPassword('');
      setAuthError('');
    } else {
      setAuthError('Incorrect password. Please try again.');
    }
  };

  const handleLogout = () => {
    setAdminUnlocked(false);
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 sm:px-6 lg:py-28">
        <div className="rounded-2xl border border-white/[0.08] bg-[#12121A] p-6 sm:p-8">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00B4FF]/15 text-[#00B4FF]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-bold text-white">
            Admin Access
          </h1>
          <p className="mt-1.5 text-sm text-[#9CA3AF]">
            Sign in to view customer orders and manage the PosterVault catalog.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-[#E5E7EB]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (authError) setAuthError('');
                }}
                autoComplete="current-password"
                placeholder="Enter admin password"
                className="mt-1.5 h-11 w-full rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3.5 text-sm text-white placeholder:text-[#6B7280] focus:border-[#00B4FF] focus:outline-none focus:ring-2 focus:ring-[#00B4FF]/25"
              />
              {authError ? (
                <p role="alert" className="mt-1.5 text-xs text-red-400">
                  {authError}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              className="vault-btn-glow inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#00B4FF] px-5 text-sm font-semibold text-[#051018] transition-colors hover:bg-[#29C2FF]"
            >
              Unlock Dashboard
            </button>
          </form>

          <p className="mt-5 border-t border-white/[0.06] pt-4 text-xs text-[#9CA3AF]">
            Default preview password: <span className="font-medium text-white">admin123</span>{' '}
            (configurable via <code className="text-[#CBD5E1]">VITE_ADMIN_PASSWORD</code> in{' '}
            <code className="text-[#CBD5E1]">.env</code>).
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-white/[0.08] pb-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-white">
            Store Admin
          </h1>
          <p className="mt-1 text-sm text-[#9CA3AF]">
            Manage Cash on Delivery orders and framed poster listings.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/[0.12] bg-[#12121A] px-4 text-xs font-medium text-[#D1D5DB] whitespace-nowrap transition-colors hover:border-white/25 hover:text-white"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          Lock Admin
        </button>
      </div>

      {/* Compact single-row summary stats */}
      <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-white/[0.08] bg-[#12121A] p-5">
          <dt className="text-xs text-[#9CA3AF]">Total Orders</dt>
          <dd className="mt-1 font-display text-2xl font-bold text-white tabular-nums">
            {orders.length}
          </dd>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#12121A] p-5">
          <dt className="text-xs text-[#9CA3AF]">Active Order Value (PKR)</dt>
          <dd className="mt-1 font-display text-2xl font-bold text-[#00B4FF] tabular-nums">
            {formatPkr(revenue)}
          </dd>
        </div>
        <div className="rounded-xl border border-white/[0.08] bg-[#12121A] p-5">
          <dt className="text-xs text-[#9CA3AF]">Catalog Posters</dt>
          <dd
            data-testid="admin-poster-count"
            className="mt-1 font-display text-2xl font-bold text-white tabular-nums"
          >
            {posters.length}
          </dd>
        </div>
      </dl>

      {/* Tabs + Add Poster button */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Admin sections"
          className="inline-flex rounded-lg border border-white/[0.08] bg-[#12121A] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            onClick={() => setActiveTab('orders')}
            className={`h-9 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'orders'
                ? 'bg-[#00B4FF] font-semibold text-[#051018]'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            Orders ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'posters'}
            onClick={() => setActiveTab('posters')}
            className={`h-9 rounded-md px-4 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === 'posters'
                ? 'bg-[#00B4FF] font-semibold text-[#051018]'
                : 'text-[#9CA3AF] hover:text-white'
            }`}
          >
            Posters ({posters.length})
          </button>
        </div>

        {activeTab === 'posters' ? (
          <button
            type="button"
            onClick={() => setEditingPoster(null)}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#00B4FF] px-4 text-sm font-semibold text-[#051018] whitespace-nowrap transition-colors hover:bg-[#29C2FF]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Add Poster
          </button>
        ) : null}
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' ? (
        <section aria-label="Customer orders" className="mt-6 space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-xl border border-white/[0.08] bg-[#12121A] p-12 text-center text-sm text-[#9CA3AF]">
              No orders have been placed yet.
            </div>
          ) : (
            orders.map((order) => (
              <article
                key={order.id}
                data-testid={`admin-order-${order.orderNumber}`}
                className="rounded-xl border border-white/[0.08] bg-[#12121A] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h2 className="font-display text-lg font-bold text-white tabular-nums">
                      {order.orderNumber}
                    </h2>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className="text-xs text-[#9CA3AF] tabular-nums">
                      {formatOrderDate(order.createdAt)}
                    </span>
                    <span aria-hidden="true" className="text-white/25">·</span>
                    <span className={`text-xs font-semibold ${STATUS_TEXT_CLASS[order.status]}`}>
                      {order.status}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <label
                      htmlFor={`status-${order.id}`}
                      className="text-xs text-[#9CA3AF] whitespace-nowrap"
                    >
                      Status
                    </label>
                    <select
                      id={`status-${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      aria-label={`Order status for ${order.orderNumber}`}
                      className="h-9 rounded-lg border border-white/[0.14] bg-[#0A0A0F] px-3 text-xs font-medium text-white focus:border-[#00B4FF] focus:outline-none"
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-12">
                  {/* Customer */}
                  <div className="text-sm lg:col-span-4">
                    <p className="text-xs text-[#9CA3AF]">Customer & Delivery</p>
                    <p className="mt-1 font-medium text-white">{order.customerName}</p>
                    <p className="text-[#D1D5DB] tabular-nums">{order.phone}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#9CA3AF]">
                      {order.address}, {order.city}
                    </p>
                    {order.notes ? (
                      <p className="mt-2 text-xs text-[#CBD5E1]">Note: {order.notes}</p>
                    ) : null}
                  </div>

                  {/* Items */}
                  <div className="text-sm lg:col-span-5">
                    <p className="text-xs text-[#9CA3AF]">Items</p>
                    <ul className="mt-1.5 space-y-1.5">
                      {order.items.map((item, idx) => (
                        <li
                          key={`${item.posterId}-${item.size}-${idx}`}
                          className="flex items-center justify-between gap-3 text-xs sm:text-sm"
                        >
                          <span className="text-[#E5E7EB]">
                            {item.title}{' '}
                            <span className="text-[#9CA3AF] tabular-nums">
                              ({item.size} × {item.quantity})
                            </span>
                          </span>
                          <span className="text-white tabular-nums whitespace-nowrap">
                            {formatPkr(item.lineTotal)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Totals */}
                  <div className="border-t border-white/[0.06] pt-3 text-sm lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                    <dl className="space-y-1.5 text-xs">
                      <div className="flex justify-between text-[#9CA3AF]">
                        <dt>Subtotal</dt>
                        <dd className="text-white tabular-nums">{formatPkr(order.subtotal)}</dd>
                      </div>
                      <div className="flex justify-between text-[#9CA3AF]">
                        <dt>Delivery</dt>
                        <dd className="text-white tabular-nums">
                          {formatPkr(order.deliveryCharge)}
                        </dd>
                      </div>
                      <div className="flex justify-between border-t border-white/[0.06] pt-2 text-sm">
                        <dt className="font-display font-semibold text-white">Total</dt>
                        <dd className="font-display font-bold text-[#00B4FF] tabular-nums">
                          {formatPkr(order.total)}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-2 text-xs text-[#9CA3AF]">{order.paymentMethod}</p>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      ) : (
        /* Posters Tab */
        <section aria-label="Poster catalog management" className="mt-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {posters.map((poster) => (
              <article
                key={poster.id}
                className="flex gap-4 rounded-xl border border-white/[0.08] bg-[#12121A] p-4"
              >
                <div className="w-20 shrink-0">
                  <FramedPoster
                    imageUrl={poster.imageUrl}
                    title={poster.title}
                    category={poster.category}
                    quoteOverlay={poster.quoteOverlay}
                    size="sm"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#9CA3AF]">
                      {poster.category}
                      {poster.featured ? (
                        <>
                          <span aria-hidden="true" className="mx-1.5 text-white/25">·</span>
                          <span className="font-medium text-[#00B4FF]">Featured</span>
                        </>
                      ) : null}
                    </p>
                    <h2 className="mt-0.5 truncate font-display text-base font-semibold text-white">
                      {poster.title}
                    </h2>
                    <p className="mt-1 text-xs text-[#D1D5DB] tabular-nums">
                      A4 {formatPkr(poster.prices.A4)}
                      <span aria-hidden="true" className="mx-1.5 text-white/25">/</span>
                      A3 {formatPkr(poster.prices.A3)}
                      <span aria-hidden="true" className="mx-1.5 text-white/25">/</span>
                      A2 {formatPkr(poster.prices.A2)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingPoster(poster)}
                      aria-label={`Edit ${poster.title}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#0A0A0F] px-3 text-xs font-medium text-white transition-colors hover:border-[#00B4FF]/60 hover:text-[#00B4FF]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      Edit
                    </button>

                    {confirmDeleteId === poster.id ? (
                      <>
                        <button
                          type="button"
                          onClick={async () => {
                            await deletePoster(poster.id);
                            setConfirmDeleteId(null);
                          }}
                          className="inline-flex h-9 items-center rounded-lg bg-red-500 px-3 text-xs font-semibold text-white transition-colors hover:bg-red-400"
                        >
                          Confirm Delete
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="inline-flex h-9 items-center px-2 text-xs text-[#9CA3AF] hover:text-white"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(poster.id)}
                        aria-label={`Delete ${poster.title}`}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0A0A0F] px-3 text-xs font-medium text-[#9CA3AF] transition-colors hover:border-red-500/40 hover:text-red-400"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {editingPoster !== undefined ? (
        <AdminPosterModal
          initial={editingPoster}
          onClose={() => setEditingPoster(undefined)}
          onSave={async (input) => {
            await savePoster(input);
          }}
        />
      ) : null}
    </div>
  );
}

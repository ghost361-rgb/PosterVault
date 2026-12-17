import type { Order, OrderStatus, Poster } from '../types/store';

/**
 * Clean Supabase REST service adapter for PosterVault.
 *
 * Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` and run
 * `supabase_schema.sql` in your Supabase SQL Editor to enable remote persistence.
 * When credentials are omitted or left as placeholders, the app automatically
 * uses the built-in localStorage data layer in `src/lib/storage.ts`.
 */

const SUPABASE_URL = (import.meta.env.VITE_SUPABASE_URL ?? '').trim().replace(/\/+$/, '');
const SUPABASE_ANON_KEY = (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim();

export function isSupabaseConfigured(): boolean {
  return (
    SUPABASE_URL.length > 0 &&
    SUPABASE_ANON_KEY.length > 0 &&
    !SUPABASE_URL.includes('your-project-id') &&
    !SUPABASE_ANON_KEY.includes('your-supabase-anon-key')
  );
}

function getHeaders(extra?: Record<string, string>): HeadersInit {
  return {
    apikey: SUPABASE_ANON_KEY,
    Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    ...extra,
  };
}

interface SupabasePosterRow {
  id: string;
  title: string;
  category: Poster['category'];
  image_url: string;
  description: string;
  price_a4: number;
  price_a3: number;
  price_a2: number;
  featured: boolean;
  quote_overlay: Poster['quoteOverlay'] | null;
  created_at: string;
}

interface SupabaseOrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  notes: string | null;
  items: Order['items'];
  subtotal: number;
  delivery_charge: number;
  total: number;
  payment_method: 'Cash on Delivery';
  status: OrderStatus;
  created_at: string;
}

function mapPosterFromRow(row: SupabasePosterRow): Poster {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    imageUrl: row.image_url,
    description: row.description,
    prices: {
      A4: row.price_a4,
      A3: row.price_a3,
      A2: row.price_a2,
    },
    featured: row.featured,
    quoteOverlay: row.quote_overlay ?? undefined,
    createdAt: row.created_at,
  };
}

function mapPosterToRow(poster: Poster): SupabasePosterRow {
  return {
    id: poster.id,
    title: poster.title,
    category: poster.category,
    image_url: poster.imageUrl,
    description: poster.description,
    price_a4: poster.prices.A4,
    price_a3: poster.prices.A3,
    price_a2: poster.prices.A2,
    featured: poster.featured,
    quote_overlay: poster.quoteOverlay ?? null,
    created_at: poster.createdAt,
  };
}

function mapOrderFromRow(row: SupabaseOrderRow): Order {
  return {
    id: row.id,
    orderNumber: row.order_number,
    customerName: row.customer_name,
    phone: row.phone,
    address: row.address,
    city: row.city,
    notes: row.notes ?? '',
    items: row.items ?? [],
    subtotal: row.subtotal,
    deliveryCharge: row.delivery_charge,
    total: row.total,
    paymentMethod: row.payment_method,
    status: row.status,
    createdAt: row.created_at,
  };
}

export async function fetchPostersRemote(): Promise<Poster[] | null> {
  if (!isSupabaseConfigured()) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/posters?select=*&order=created_at.asc`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error(`Supabase fetchPosters failed (${res.status})`);
  const rows = (await res.json()) as SupabasePosterRow[];
  return rows.map(mapPosterFromRow);
}

export async function upsertPosterRemote(poster: Poster): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/posters`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'resolution=merge-duplicates,return=minimal' }),
    body: JSON.stringify(mapPosterToRow(poster)),
  });
  if (!res.ok) throw new Error(`Supabase upsertPoster failed (${res.status})`);
}

export async function deletePosterRemote(posterId: string): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/posters?id=eq.${encodeURIComponent(posterId)}`,
    {
      method: 'DELETE',
      headers: getHeaders({ Prefer: 'return=minimal' }),
    },
  );
  if (!res.ok) throw new Error(`Supabase deletePoster failed (${res.status})`);
}

export async function fetchOrdersRemote(): Promise<Order[] | null> {
  if (!isSupabaseConfigured()) return null;
  const res = await fetch(`${SUPABASE_URL}/rest/v1/orders?select=*&order=created_at.desc`, {
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error(`Supabase fetchOrders failed (${res.status})`);
  const rows = (await res.json()) as SupabaseOrderRow[];
  return rows.map(mapOrderFromRow);
}

export async function createOrderRemote(order: Order): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const payload: SupabaseOrderRow = {
    id: order.id,
    order_number: order.orderNumber,
    customer_name: order.customerName,
    phone: order.phone,
    address: order.address,
    city: order.city,
    notes: order.notes || null,
    items: order.items,
    subtotal: order.subtotal,
    delivery_charge: order.deliveryCharge,
    total: order.total,
    payment_method: order.paymentMethod,
    status: order.status,
    created_at: order.createdAt,
  };
  const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
    method: 'POST',
    headers: getHeaders({ Prefer: 'return=minimal' }),
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Supabase createOrder failed (${res.status})`);
}

export async function updateOrderStatusRemote(
  orderId: string,
  status: OrderStatus,
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}`,
    {
      method: 'PATCH',
      headers: getHeaders({ Prefer: 'return=minimal' }),
      body: JSON.stringify({ status }),
    },
  );
  if (!res.ok) throw new Error(`Supabase updateOrderStatus failed (${res.status})`);
}

import { INITIAL_POSTERS, SEED_ORDERS } from '../data/catalog';
import type { CartItem, Order, Poster } from '../types/store';

const KEYS = {
  posters: 'postervault_posters_v1',
  orders: 'postervault_orders_v1',
  cart: 'postervault_cart_v1',
  adminSession: 'postervault_admin_auth_v1',
} as const;

function readJson<T>(key: string): T | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing contexts.
  }
}

export function loadPosters(): Poster[] {
  const stored = readJson<Poster[]>(KEYS.posters);
  if (Array.isArray(stored) && stored.length > 0) {
    return stored;
  }
  writeJson(KEYS.posters, INITIAL_POSTERS);
  return INITIAL_POSTERS;
}

export function savePosters(posters: Poster[]): void {
  writeJson(KEYS.posters, posters);
}

export function loadOrders(): Order[] {
  const stored = readJson<Order[]>(KEYS.orders);
  if (Array.isArray(stored)) {
    return stored;
  }
  writeJson(KEYS.orders, SEED_ORDERS);
  return SEED_ORDERS;
}

export function saveOrders(orders: Order[]): void {
  writeJson(KEYS.orders, orders);
}

export function loadCart(): CartItem[] {
  const stored = readJson<CartItem[]>(KEYS.cart);
  return Array.isArray(stored) ? stored : [];
}

export function saveCart(items: CartItem[]): void {
  writeJson(KEYS.cart, items);
}

export function isAdminUnlocked(): boolean {
  try {
    return window.sessionStorage.getItem(KEYS.adminSession) === 'true';
  } catch {
    return false;
  }
}

export function setAdminUnlocked(unlocked: boolean): void {
  try {
    if (unlocked) {
      window.sessionStorage.setItem(KEYS.adminSession, 'true');
    } else {
      window.sessionStorage.removeItem(KEYS.adminSession);
    }
  } catch {
    // Ignore sessionStorage errors.
  }
}

export function getExpectedAdminPassword(): string {
  const configured = (import.meta.env.VITE_ADMIN_PASSWORD ?? '').trim();
  return configured.length > 0 ? configured : 'admin123';
}

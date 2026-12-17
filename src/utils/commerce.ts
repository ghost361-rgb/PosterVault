import type {
  CartItem,
  CheckoutFormErrors,
  CheckoutFormValues,
  Order,
  Poster,
  PosterCategory,
  PosterPrices,
  PosterSize,
} from '../types/store';

export const DELIVERY_CHARGE_PKR = 300;

export const DEFAULT_POSTER_PRICES: PosterPrices = {
  A4: 1500,
  A3: 2200,
  A2: 3200,
};

export const WHATSAPP_PHONE_E164 = '923491595901';

/**
 * Formats an integer PKR amount with comma separators, e.g. 1500 -> "Rs 1,500".
 */
export function formatPkr(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `Rs ${safe.toLocaleString('en-PK')}`;
}

export function getStartingPrice(poster: Pick<Poster, 'prices'>): number {
  return Math.min(poster.prices.A4, poster.prices.A3, poster.prices.A2);
}

/**
 * Strict Pakistani mobile number validation accepting:
 * - 03XX XXXXXXX or 03XXXXXXXXX
 * - +92 3XX XXXXXXX or +923XXXXXXXXX
 */
export function validatePakistaniPhone(raw: string): {
  valid: boolean;
  normalized: string;
  error?: string;
} {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      valid: false,
      normalized: '',
      error: 'Phone number is required.',
    };
  }

  const localPattern = /^03\d{2}\s?\d{7}$/;
  const intlPattern = /^\+92\s?3\d{2}\s?\d{7}$/;

  if (localPattern.test(trimmed)) {
    const digits = trimmed.replace(/\s+/g, '');
    return {
      valid: true,
      normalized: `${digits.slice(0, 4)} ${digits.slice(4)}`,
    };
  }

  if (intlPattern.test(trimmed)) {
    const digits = trimmed.replace(/\s+/g, '').slice(3); // 10 digits starting with 3
    return {
      valid: true,
      normalized: `+92 ${digits.slice(0, 3)} ${digits.slice(3)}`,
    };
  }

  return {
    valid: false,
    normalized: trimmed,
    error:
      'Enter a valid Pakistani mobile number (e.g. 0300 1234567 or +92 300 1234567).',
  };
}

export function validateCheckoutForm(
  values: CheckoutFormValues,
): CheckoutFormErrors {
  const errors: CheckoutFormErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneCheck = validatePakistaniPhone(values.phone);
  if (!phoneCheck.valid && phoneCheck.error) {
    errors.phone = phoneCheck.error;
  }

  if (values.address.trim().length < 8) {
    errors.address = 'Please enter your complete street address and house number.';
  }

  if (values.city.trim().length < 2) {
    errors.city = 'Please enter your city.';
  }

  return errors;
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  deliveryCharge: number;
  grandTotal: number;
} {
  let itemCount = 0;
  let subtotal = 0;
  for (const item of items) {
    const qty = Math.max(0, Math.floor(item.quantity));
    itemCount += qty;
    subtotal += item.unitPrice * qty;
  }
  const deliveryCharge = itemCount > 0 ? DELIVERY_CHARGE_PKR : 0;
  return {
    itemCount,
    subtotal,
    deliveryCharge,
    grandTotal: subtotal + deliveryCharge,
  };
}

export function addOrUpdateCartItem(
  items: CartItem[],
  poster: Poster,
  size: PosterSize,
  quantityToAdd: number,
): CartItem[] {
  const safeAdd = Math.max(1, Math.min(20, Math.floor(quantityToAdd)));
  const unitPrice = poster.prices[size];
  const existingIndex = items.findIndex(
    (entry) => entry.posterId === poster.id && entry.size === size,
  );

  if (existingIndex === -1) {
    return [
      ...items,
      {
        posterId: poster.id,
        title: poster.title,
        category: poster.category,
        imageUrl: poster.imageUrl,
        quoteOverlay: poster.quoteOverlay,
        size,
        unitPrice,
        quantity: safeAdd,
      },
    ];
  }

  return items.map((entry, idx) =>
    idx === existingIndex
      ? {
          ...entry,
          unitPrice,
          quantity: Math.min(20, entry.quantity + safeAdd),
        }
      : entry,
  );
}

export function setCartItemQuantity(
  items: CartItem[],
  posterId: string,
  size: PosterSize,
  nextQuantity: number,
): CartItem[] {
  if (nextQuantity <= 0) {
    return items.filter(
      (entry) => !(entry.posterId === posterId && entry.size === size),
    );
  }
  const clamped = Math.min(20, Math.floor(nextQuantity));
  return items.map((entry) =>
    entry.posterId === posterId && entry.size === size
      ? { ...entry, quantity: clamped }
      : entry,
  );
}

export function removeCartItem(
  items: CartItem[],
  posterId: string,
  size: PosterSize,
): CartItem[] {
  return items.filter(
    (entry) => !(entry.posterId === posterId && entry.size === size),
  );
}

export function filterPosters(
  posters: Poster[],
  category: PosterCategory | 'All',
  query: string,
): Poster[] {
  const normalizedQuery = query.trim().toLowerCase();
  return posters.filter((poster) => {
    const matchesCategory = category === 'All' || poster.category === category;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      poster.title.toLowerCase().includes(normalizedQuery) ||
      poster.category.toLowerCase().includes(normalizedQuery) ||
      poster.description.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function generateNextOrderNumber(existingOrders: Pick<Order, 'orderNumber'>[]): string {
  let maxNum = 1000;
  for (const order of existingOrders) {
    const match = /^PV-(\d+)$/i.exec(order.orderNumber.trim());
    if (match) {
      const parsed = Number.parseInt(match[1], 10);
      if (Number.isFinite(parsed) && parsed > maxNum) {
        maxNum = parsed;
      }
    }
  }
  return `PV-${maxNum + 1}`;
}

export function buildWhatsAppOrderUrl(
  orderNumber: string,
  customerName?: string,
  total?: number,
): string {
  const parts = [`Assalam-o-Alaikum PosterVault! I just placed order ${orderNumber}.`];
  if (customerName) {
    parts.push(`Name: ${customerName.trim()}.`);
  }
  if (typeof total === 'number' && Number.isFinite(total)) {
    parts.push(`Total: ${formatPkr(total)} (Cash on Delivery).`);
  }
  parts.push('Please confirm my order.');
  return `https://wa.me/${WHATSAPP_PHONE_E164}?text=${encodeURIComponent(parts.join(' '))}`;
}

export function slugifyPosterId(title: string): string {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  const suffix = Math.random().toString(36).slice(2, 6);
  return `pv-${base || 'poster'}-${suffix}`;
}

export function formatOrderDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleDateString('en-PK', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

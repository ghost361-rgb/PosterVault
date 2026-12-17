import type { Order } from '../types/store';
import { formatPkr } from '../utils/commerce';

/**
 * Resend order notification service for PosterVault.
 *
 * Security note: Keep `RESEND_API_KEY` on your server or Supabase Edge Function.
 * Point `VITE_RESEND_ENDPOINT` to that endpoint (e.g. `/api/notify-order` or a
 * Supabase Edge Function URL) to send live email alerts via Resend.
 * When `VITE_RESEND_ENDPOINT` is unset, order placement succeeds seamlessly in
 * local mode and returns `{ sent: false, reason: 'unconfigured' }`.
 */

const RESEND_ENDPOINT = (import.meta.env.VITE_RESEND_ENDPOINT ?? '').trim();
const NOTIFICATION_EMAIL =
  (import.meta.env.VITE_STORE_NOTIFICATION_EMAIL ?? '').trim() ||
  'phantomvelvet12@gmail.com';

export interface OrderEmailPayload {
  to: string;
  subject: string;
  text: string;
  orderNumber: string;
}

export function isEmailConfigured(): boolean {
  return RESEND_ENDPOINT.length > 0;
}

export function buildOrderEmailPayload(order: Order): OrderEmailPayload {
  const itemLines = order.items.map(
    (item) =>
      `- ${item.title} (${item.size}) x${item.quantity} — ${formatPkr(item.lineTotal)}`,
  );

  const text = [
    `New PosterVault Order: ${order.orderNumber}`,
    '',
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `City: ${order.city}`,
    `Address: ${order.address}`,
    order.notes ? `Notes: ${order.notes}` : 'Notes: None',
    '',
    'Items:',
    ...itemLines,
    '',
    `Subtotal: ${formatPkr(order.subtotal)}`,
    `Delivery Charge: ${formatPkr(order.deliveryCharge)}`,
    `Grand Total: ${formatPkr(order.total)}`,
    `Payment Method: ${order.paymentMethod}`,
  ].join('\n');

  return {
    to: NOTIFICATION_EMAIL,
    subject: `New Order ${order.orderNumber} — ${order.customerName} (${formatPkr(order.total)})`,
    text,
    orderNumber: order.orderNumber,
  };
}

export async function sendOrderNotificationEmail(
  order: Order,
): Promise<{ sent: boolean; reason?: string }> {
  if (!isEmailConfigured()) {
    return { sent: false, reason: 'unconfigured' };
  }

  try {
    const payload = buildOrderEmailPayload(order);
    const response = await fetch(RESEND_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, order }),
    });
    if (!response.ok) {
      return { sent: false, reason: `HTTP ${response.status}` };
    }
    return { sent: true };
  } catch {
    return { sent: false, reason: 'network_error' };
  }
}

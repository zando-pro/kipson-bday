import { WHATSAPP_NUMBER } from '../data/site';

/** ₹1,048 style price, Indian digit grouping. */
export const formatPrice = (amount) => `₹${Number(amount || 0).toLocaleString('en-IN')}`;

/** https://wa.me/<number>?text=<encoded message> */
export const waLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

/** JC-YYYYMMDD-XXXX, e.g. JC-20261206-4821 */
export function generateOrderId(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `JC-${y}${m}${d}-${rand}`;
}

/**
 * Builds the pre-filled WhatsApp order message.
 * Product names and colours are always sent in English so the shop
 * receives every order in the same format.
 */
export function buildOrderMessage({ orderId, lines, subtotal, customer }) {
  const out = ['🛍️ *New Order – Jen Craftz*', `🆔 Order ID: ${orderId}`, '', '*Items:*'];

  lines.forEach((line, i) => {
    const color = line.color ? ` (${line.color})` : '';
    out.push(`${i + 1}. ${line.name}${color} × ${line.qty} – ${formatPrice(line.total)}`);
    if (line.personalise) out.push(`   ✏️ Personalise: "${line.personalise}"`);
    if (line.refLink) out.push(`   🔗 Reference: ${line.refLink}`);
  });

  out.push(
    '',
    `💰 *Subtotal: ${formatPrice(subtotal)}*`,
    '🚚 Delivery & payment: to be confirmed',
    '',
    `👤 Name: ${customer.name}`,
    `📞 Phone: ${customer.phone}`,
    `🏠 Address: ${customer.address}, ${customer.city}, ${customer.state} – ${customer.pincode}`,
  );
  if (customer.occasion) out.push(`🎉 Occasion: ${customer.occasion}`);
  if (customer.notes) out.push(`📝 Notes: ${customer.notes}`);

  return out.join('\n');
}

/** Message for the "Custom Order" form. */
export function buildCustomMessage({ name, phone, what, budget, occasion, neededBy, refLink }) {
  const out = ['🎨 *Custom Order Request – Jen Craftz*', '', `👤 Name: ${name}`, `📞 Phone: ${phone}`, '', `💭 *What I'd like:*`, what];
  out.push('');
  if (budget) out.push(`💰 Budget: ${budget}`);
  if (occasion) out.push(`🎉 Occasion: ${occasion}`);
  if (neededBy) out.push(`📅 Needed by: ${formatDate(neededBy)}`);
  if (refLink) out.push(`🔗 Reference: ${refLink}`);
  return out.join('\n').trim();
}

/** '2026-12-24' → '24 Dec 2026' (no timezone shift). */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Today as 'YYYY-MM-DD' in local time, for <input type="date" min>. */
export function todayISO() {
  const now = new Date();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${m}-${d}`;
}

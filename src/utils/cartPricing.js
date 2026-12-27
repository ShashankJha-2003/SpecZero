/**
 * Configurable cart pricing calculator (Indian Market INR ₹).
 *
 * IMPORTANT: Shipping and tax values below are configurable frontend development
 * placeholders (via Vite env vars, defaulting to 0 so no unverified tax rate or
 * shipping policy is invented). Authoritative totals are calculated server-side
 * during backend checkout integration.
 */
function parseEnvNumber(raw, fallback = 0) {
  if (raw === undefined || raw === null || raw === '') return fallback;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export const CART_PRICING_CONFIG = {
  shippingFlatInr: parseEnvNumber(import.meta.env.VITE_ESTIMATED_SHIPPING_INR, 0),
  taxRatePercent: parseEnvNumber(import.meta.env.VITE_ESTIMATED_TAX_RATE_PERCENT, 0),
  isPlaceholderEstimate: true,
};

export function calculateItemSubtotal(item) {
  const price = Math.max(0, Number(item?.price) || 0);
  const qty = Math.max(0, Number(item?.quantity) || 0);
  return price * qty;
}

export function calculateCartPricing(items = [], config = CART_PRICING_CONFIG) {
  let subtotal = 0;
  let originalSubtotal = 0;
  let totalQuantity = 0;
  let eligibleQuantity = 0;

  items.forEach((item) => {
    const qty = Math.max(0, Number(item?.quantity) || 0);
    const price = Math.max(0, Number(item?.price) || 0);
    const original = Math.max(price, Number(item?.originalPrice) || price);

    totalQuantity += qty;

    if (item?.isUnavailable) return;

    eligibleQuantity += qty;
    subtotal += price * qty;
    originalSubtotal += original * qty;
  });

  const discount = Math.max(0, originalSubtotal - subtotal);
  const shipping = eligibleQuantity > 0 ? Math.max(0, Number(config.shippingFlatInr) || 0) : 0;
  const taxRate = Math.max(0, Number(config.taxRatePercent) || 0);
  const tax = eligibleQuantity > 0 && taxRate > 0 ? Math.round((subtotal * taxRate) / 100) : 0;
  const grandTotal = subtotal + shipping + tax;

  return {
    subtotal,
    discount,
    shipping,
    tax,
    taxRate,
    grandTotal,
    totalQuantity,
    eligibleQuantity,
    isShippingConfigured: Number(config.shippingFlatInr) > 0,
    isTaxConfigured: taxRate > 0,
    isPlaceholderEstimate: Boolean(config.isPlaceholderEstimate),
  };
}

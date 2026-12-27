import { BRAND } from '@/constants/brand';

export function formatCurrency(amount) {
  const numeric = Number(amount);
  if (Number.isNaN(numeric)) return '';
  return new Intl.NumberFormat(BRAND.currencyLocale, {
    style: 'currency',
    currency: BRAND.currencyCode,
    minimumFractionDigits: numeric % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(numeric);
}

export function calculateDiscountPercent(price, originalPrice) {
  const current = Number(price);
  const original = Number(originalPrice);
  if (!original || original <= current || current < 0) return 0;
  return Math.round(((original - current) / original) * 100);
}

import { createContext } from 'react';
import { AVAILABILITY_STATES } from '@/constants/conditions';

export const CartContext = createContext(null);

export function isProductPurchasable(product) {
  if (!product) return false;
  const stock = Number(product.stock) || 0;
  return (
    stock > 0 &&
    product.status !== AVAILABILITY_STATES.SOLD &&
    product.status !== AVAILABILITY_STATES.RESERVED
  );
}

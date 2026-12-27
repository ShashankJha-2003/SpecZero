import { useContext } from 'react';
import { CartContext, isProductPurchasable } from '@/context/cartStore';

export { isProductPurchasable };

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider.');
  }
  return ctx;
}

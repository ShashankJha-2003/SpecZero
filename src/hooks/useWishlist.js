import { useContext } from 'react';
import { WishlistContext } from '@/context/wishlistStore';

/**
 * Shared wishlist hook backed by WishlistProvider so wishlist state
 * stays synchronized across Catalogue, Product Details, and Homepage.
 */
export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error('useWishlist must be used within a WishlistProvider.');
  }
  return ctx;
}

import { AVAILABILITY_STATES } from '@/constants/conditions';
import { isProductPurchasable } from '@/context/cartStore';

const GUEST_CART_STORAGE_KEY = 'ironspec_cart_items_v1';
const ACCOUNT_CART_PREFIX = 'ironspec_cart_customer_';

function storageKeyFor(customerId) {
  return customerId ? `${ACCOUNT_CART_PREFIX}${customerId}` : GUEST_CART_STORAGE_KEY;
}

/**
 * Reusable temporary frontend persistence service for Shopping Cart.
 * Supports isolated guest vs authenticated customer scopes and centralized
 * stock-safe merging on sign-in until Phase 10 /api/v1/cart integration.
 */
export const cartService = {
  readStorage(customerId = null) {
    try {
      const raw = window.localStorage.getItem(storageKeyFor(customerId));
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => item && typeof item.id === 'string')
        .map((item) => ({
          ...item,
          price: Math.max(0, Number(item.price) || 0),
          stock: Math.max(0, Number(item.stock) || 0),
          quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
        }));
    } catch {
      return [];
    }
  },

  writeStorage(items, customerId = null) {
    try {
      window.localStorage.setItem(storageKeyFor(customerId), JSON.stringify(items));
    } catch {
      // Ignore private-browsing / quota failures
    }
  },

  clearStorage(customerId = null) {
    try {
      window.localStorage.removeItem(storageKeyFor(customerId));
    } catch {
      // Ignore storage failures
    }
  },

  /**
   * Central guest -> authenticated cart merger.
   * Deduplicates by product ID, preserves quantities, and enforces available stock caps.
   */
  mergeGuestCartWithAccount(guestItems = [], accountItems = []) {
    const mergedMap = new Map();
    accountItems.forEach((item) => {
      if (item?.id) mergedMap.set(item.id, { ...item });
    });

    let mergedCount = 0;
    let clampedCount = 0;

    guestItems.forEach((guestItem) => {
      if (!guestItem?.id) return;
      const guestStock = Math.max(0, Number(guestItem.stock) || 0);
      const guestQty = Math.max(1, Math.floor(Number(guestItem.quantity) || 1));

      if (mergedMap.has(guestItem.id)) {
        const existing = mergedMap.get(guestItem.id);
        const maxStock = Math.max(1, Number(existing.stock) || guestStock || 1);
        const combined = existing.quantity + guestQty;
        const capped = Math.min(combined, maxStock);
        if (combined > maxStock) clampedCount += 1;
        mergedMap.set(guestItem.id, {
          ...existing,
          stock: maxStock,
          quantity: capped,
        });
        mergedCount += 1;
      } else {
        const capped = guestStock > 0 ? Math.min(guestQty, guestStock) : guestQty;
        if (guestStock > 0 && guestQty > guestStock) clampedCount += 1;
        mergedMap.set(guestItem.id, {
          ...guestItem,
          quantity: capped,
        });
        mergedCount += 1;
      }
    });

    return {
      mergedItems: [...mergedMap.values()],
      mergedCount,
      clampedCount,
    };
  },

  buildCartSnapshot(product, quantity) {
    return {
      id: product.id,
      sku: product.sku || '',
      name: product.name,
      brand: product.brand,
      model: product.model || '',
      category: product.category || '',
      condition: product.condition,
      price: Math.max(0, Number(product.price) || 0),
      originalPrice: product.originalPrice ? Number(product.originalPrice) : null,
      stock: Math.max(0, Number(product.stock) || 0),
      status: product.status || AVAILABILITY_STATES.AVAILABLE,
      image:
        product.image ||
        product.galleryImages?.[0]?.src ||
        product.images?.[0]?.src ||
        product.images?.[0] ||
        '',
      imageFit: product.imageFit || 'cover',
      specs: Array.isArray(product.specs) ? product.specs : [],
      quantity: Math.max(1, Math.floor(Number(quantity) || 1)),
    };
  },

  /**
   * Reconciles stored cart items against latest known product inventory records
   * so sold, reserved, or reduced-stock items are surfaced gracefully.
   */
  reconcileWithInventory(cartItems = [], liveProducts = []) {
    const liveById = new Map(liveProducts.map((p) => [p.id, p]));

    return cartItems.map((item) => {
      const live = liveById.get(item.id);
      if (!live) {
        return {
          ...item,
          isUnavailable: true,
          unavailableReason: 'This hardware listing is no longer available in inventory.',
          exceedsStock: false,
        };
      }

      const purchasable = isProductPurchasable(live);
      const liveStock = Math.max(0, Number(live.stock) || 0);
      const exceedsStock = purchasable && item.quantity > liveStock;

      let unavailableReason = '';
      if (!purchasable) {
        unavailableReason =
          live.status === AVAILABILITY_STATES.RESERVED
            ? 'This unit has been reserved and cannot be checked out.'
            : 'This unit is currently sold out.';
      }

      return {
        ...item,
        name: live.name || item.name,
        brand: live.brand || item.brand,
        model: live.model || item.model,
        condition: live.condition || item.condition,
        price: Number(live.price) || item.price,
        originalPrice: live.originalPrice ?? item.originalPrice ?? null,
        stock: liveStock,
        status: live.status || item.status,
        image: live.image || item.image,
        isUnavailable: !purchasable,
        unavailableReason,
        exceedsStock,
      };
    });
  },
};

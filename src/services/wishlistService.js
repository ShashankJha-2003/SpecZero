import { AVAILABILITY_STATES } from '@/constants/conditions';

const GUEST_WISHLIST_STORAGE_KEY = 'ironspec_wishlist_ids';
const ACCOUNT_WISHLIST_PREFIX = 'ironspec_wishlist_customer_';

function storageKeyFor(customerId) {
  return customerId ? `${ACCOUNT_WISHLIST_PREFIX}${customerId}` : GUEST_WISHLIST_STORAGE_KEY;
}

/**
 * Reusable temporary frontend persistence service for Wishlist.
 * Supports guest vs authenticated scopes and deduplicated merging on login.
 */
export const wishlistService = {
  readStorage(customerId = null) {
    try {
      const raw = window.localStorage.getItem(storageKeyFor(customerId));
      const parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];

      const seen = new Set();
      const normalized = [];

      parsed.forEach((entry) => {
        if (typeof entry === 'string' && entry.trim() && !seen.has(entry)) {
          seen.add(entry);
          normalized.push({ id: entry, savedAt: null, snapshot: null });
        } else if (entry && typeof entry.id === 'string' && !seen.has(entry.id)) {
          seen.add(entry.id);
          normalized.push({
            id: entry.id,
            savedAt: entry.savedAt || null,
            snapshot: entry.snapshot || null,
          });
        }
      });

      return normalized;
    } catch {
      return [];
    }
  },

  writeStorage(entries, customerId = null) {
    try {
      window.localStorage.setItem(storageKeyFor(customerId), JSON.stringify(entries));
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
   * Central guest -> authenticated wishlist merger preventing duplicates.
   */
  mergeGuestWishlistWithAccount(guestEntries = [], accountEntries = []) {
    const byId = new Map();
    accountEntries.forEach((entry) => {
      if (entry?.id) byId.set(entry.id, entry);
    });

    let addedCount = 0;
    guestEntries.forEach((guestEntry) => {
      if (!guestEntry?.id) return;
      if (!byId.has(guestEntry.id)) {
        byId.set(guestEntry.id, guestEntry);
        addedCount += 1;
      } else if (!byId.get(guestEntry.id).snapshot && guestEntry.snapshot) {
        byId.set(guestEntry.id, { ...byId.get(guestEntry.id), snapshot: guestEntry.snapshot });
      }
    });

    return {
      mergedEntries: [...byId.values()],
      addedCount,
    };
  },

  buildEntry(product) {
    return {
      id: product.id,
      savedAt: new Date().toISOString(),
      snapshot: {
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
      },
    };
  },
};

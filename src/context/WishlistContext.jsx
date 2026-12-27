import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { WishlistContext } from './wishlistStore';
import { useAuth } from '@/hooks/useAuth';
import { wishlistService } from '@/services/wishlistService';
import { notify } from '@/components/feedback/toast';

/**
 * Shared client-side wishlist context (temporary local persistence via wishlistService
 * until customer account wishlist API integration).
 * Supports guest wishlists and automatic duplicate-free merging on sign-in.
 */
export function WishlistProvider({ children }) {
  const { customer, authLoading } = useAuth();
  const activeCustomerId = customer?.id || null;

  const [entries, setEntries] = useState(() => wishlistService.readStorage(null));
  const entriesRef = useRef(entries);
  entriesRef.current = entries;

  const prevCustomerIdRef = useRef(null);
  const initializedScopeRef = useRef(false);

  // Sync & merge wishlist seamlessly when transitioning between guest <-> authenticated customer
  useEffect(() => {
    if (authLoading) return;

    const prevId = prevCustomerIdRef.current;
    const nextId = activeCustomerId;

    if (initializedScopeRef.current && prevId === nextId) return;

    if (nextId) {
      const guestEntries =
        prevId === null ? entriesRef.current : wishlistService.readStorage(null);
      const accountEntries = wishlistService.readStorage(nextId);

      if (guestEntries.length > 0) {
        const { mergedEntries, addedCount } = wishlistService.mergeGuestWishlistWithAccount(
          guestEntries,
          accountEntries
        );
        entriesRef.current = mergedEntries;
        setEntries(mergedEntries);
        wishlistService.writeStorage(mergedEntries, nextId);
        wishlistService.clearStorage(null);

        if (initializedScopeRef.current && addedCount > 0) {
          notify.info(
            `Merged ${addedCount} saved wishlist ${addedCount === 1 ? 'item' : 'items'} into your account.`
          );
        }
      } else {
        entriesRef.current = accountEntries;
        setEntries(accountEntries);
      }
    } else {
      const guestEntries = wishlistService.readStorage(null);
      entriesRef.current = guestEntries;
      setEntries(guestEntries);
    }

    prevCustomerIdRef.current = nextId;
    initializedScopeRef.current = true;
  }, [activeCustomerId, authLoading]);

  // Persist active wishlist changes to active storage scope
  useEffect(() => {
    if (authLoading || !initializedScopeRef.current) return;
    wishlistService.writeStorage(entries, activeCustomerId);
  }, [entries, activeCustomerId, authLoading]);

  const wishlistIds = useMemo(() => entries.map((entry) => entry.id), [entries]);

  const isWishlisted = useCallback(
    (productId) => Boolean(productId && wishlistIds.includes(productId)),
    [wishlistIds]
  );

  const addToWishlist = useCallback((product, { silent = false } = {}) => {
    if (!product?.id) return { ok: false, duplicate: false };
    const prev = entriesRef.current;
    const exists = prev.some((item) => item.id === product.id);
    const label = `${product.brand || ''} ${product.model || product.name || 'item'}`.trim();

    if (exists) {
      // Refresh snapshot without duplicating the entry
      const refreshed = prev.map((item) =>
        item.id === product.id ? wishlistService.buildEntry(product) : item
      );
      entriesRef.current = refreshed;
      setEntries(refreshed);
      if (!silent) {
        notify.info(`${label} is already in your wishlist.`);
      }
      return { ok: true, duplicate: true };
    }

    const next = [wishlistService.buildEntry(product), ...prev];
    entriesRef.current = next;
    setEntries(next);

    if (!silent) {
      notify.success(`Saved ${label} to wishlist.`);
    }
    return { ok: true, duplicate: false };
  }, []);

  const removeFromWishlist = useCallback((productId, { silent = false } = {}) => {
    if (!productId) return;
    const prev = entriesRef.current;
    const target = prev.find((item) => item.id === productId);
    if (!target) return;

    const next = prev.filter((item) => item.id !== productId);
    entriesRef.current = next;
    setEntries(next);

    if (!silent) {
      const snap = target.snapshot;
      const label = snap ? `${snap.brand || ''} ${snap.model || snap.name}`.trim() : 'item';
      notify.info(`Removed ${label} from wishlist.`);
    }
  }, []);

  const toggleWishlist = useCallback(
    (product) => {
      if (!product?.id) return;
      const exists = entriesRef.current.some((item) => item.id === product.id);
      if (exists) {
        removeFromWishlist(product.id);
      } else {
        addToWishlist(product);
      }
    },
    [addToWishlist, removeFromWishlist]
  );

  const clearWishlist = useCallback(
    ({ silent = false } = {}) => {
      if (entriesRef.current.length === 0) return;
      entriesRef.current = [];
      setEntries([]);
      wishlistService.clearStorage(activeCustomerId);
      if (!silent) {
        notify.info('Wishlist cleared.');
      }
    },
    [activeCustomerId]
  );

  const value = useMemo(
    () => ({
      wishlistEntries: entries,
      wishlistIds,
      wishlistCount: entries.length,
      isWishlisted,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    }),
    [
      entries,
      wishlistIds,
      isWishlisted,
      addToWishlist,
      removeFromWishlist,
      toggleWishlist,
      clearWishlist,
    ]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

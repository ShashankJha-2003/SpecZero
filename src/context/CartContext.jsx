import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { CartContext, isProductPurchasable } from './cartStore';
import { useAuth } from '@/hooks/useAuth';
import { cartService } from '@/services/cartService';
import { calculateCartPricing } from '@/utils/cartPricing';
import { notify } from '@/components/feedback/toast';

/**
 * Shared client-side shopping cart state (temporary local persistence via cartService
 * until Phase 10 /api/v1/cart backend integration).
 * Supports guest shopping and automatic stock-safe merging on customer sign-in.
 */
export function CartProvider({ children }) {
  const { customer, authLoading } = useAuth();
  const activeCustomerId = customer?.id || null;

  const [items, setItems] = useState(() => cartService.readStorage(null));
  const itemsRef = useRef(items);
  itemsRef.current = items;

  const prevCustomerIdRef = useRef(null);
  const initializedScopeRef = useRef(false);

  // Sync & merge cart seamlessly whenever auth state transitions (guest <-> customer)
  useEffect(() => {
    if (authLoading) return;

    const prevId = prevCustomerIdRef.current;
    const nextId = activeCustomerId;

    if (initializedScopeRef.current && prevId === nextId) return;

    if (nextId) {
      const guestItems = prevId === null ? itemsRef.current : cartService.readStorage(null);
      const accountItems = cartService.readStorage(nextId);

      if (guestItems.length > 0) {
        const { mergedItems, mergedCount, clampedCount } = cartService.mergeGuestCartWithAccount(
          guestItems,
          accountItems
        );
        itemsRef.current = mergedItems;
        setItems(mergedItems);
        cartService.writeStorage(mergedItems, nextId);
        cartService.clearStorage(null);

        if (initializedScopeRef.current && mergedCount > 0) {
          notify.info(
            clampedCount > 0
              ? 'Your guest cart was merged with your account (quantities adjusted to available stock).'
              : 'Your guest cart items were merged into your account.'
          );
        }
      } else {
        itemsRef.current = accountItems;
        setItems(accountItems);
      }
    } else {
      const guestItems = cartService.readStorage(null);
      itemsRef.current = guestItems;
      setItems(guestItems);
    }

    prevCustomerIdRef.current = nextId;
    initializedScopeRef.current = true;
  }, [activeCustomerId, authLoading]);

  // Persist active cart changes to the active storage scope
  useEffect(() => {
    if (authLoading || !initializedScopeRef.current) return;
    cartService.writeStorage(items, activeCustomerId);
  }, [items, activeCustomerId, authLoading]);

  const getItemQuantity = useCallback(
    (productId) => {
      const found = items.find((entry) => entry.id === productId);
      return found ? Number(found.quantity) || 0 : 0;
    },
    [items]
  );

  const addToCart = useCallback((product, requestedQty = 1, { silent = false } = {}) => {
    if (!isProductPurchasable(product)) {
      if (!silent) {
        notify.error('This product is currently unavailable for purchase.');
      }
      return { ok: false, reason: 'unavailable', added: 0 };
    }

    const maxStock = Math.max(0, Number(product.stock) || 0);
    const qtyToAdd = Math.max(1, Math.floor(Number(requestedQty) || 1));

    const prev = itemsRef.current;
    const existing = prev.find((entry) => entry.id === product.id);
    const currentQty = existing ? Number(existing.quantity) || 0 : 0;
    const availableToAdd = Math.max(0, maxStock - currentQty);

    if (availableToAdd <= 0) {
      if (!silent) {
        notify.error(
          `Maximum available stock (${maxStock}) for this item is already in your cart.`
        );
      }
      return { ok: false, reason: 'stock_limit', added: 0, maxStock, currentQty };
    }

    const appliedAdd = Math.min(qtyToAdd, availableToAdd);
    const nextQty = currentQty + appliedAdd;
    const clamped = appliedAdd < qtyToAdd;

    const snapshot = cartService.buildCartSnapshot(product, nextQty);
    const nextItems = existing
      ? prev.map((entry) => (entry.id === product.id ? snapshot : entry))
      : [...prev, snapshot];

    itemsRef.current = nextItems;
    setItems(nextItems);

    if (!silent) {
      if (clamped) {
        notify.info(
          `Added ${appliedAdd} unit${appliedAdd === 1 ? '' : 's'} — capped at available stock (${maxStock}).`
        );
      } else {
        notify.success(
          `Added ${appliedAdd} × ${product.brand} ${product.model || product.name} to cart.`
        );
      }
    }

    return { ok: true, added: appliedAdd, clamped, nextQty, maxStock };
  }, []);

  const updateQuantity = useCallback((productId, nextQuantity, { maxStockOverride, silent = false } = {}) => {
    const qty = Math.floor(Number(nextQuantity) || 0);
    const prev = itemsRef.current;
    const existing = prev.find((entry) => entry.id === productId);
    if (!existing) return { ok: false };

    if (qty <= 0) {
      const filtered = prev.filter((entry) => entry.id !== productId);
      itemsRef.current = filtered;
      setItems(filtered);
      if (!silent) {
        notify.info(`Removed ${existing.brand} ${existing.model || existing.name} from cart.`);
      }
      return { ok: true, removed: true };
    }

    const rawStock = maxStockOverride !== undefined ? Number(maxStockOverride) : Number(existing.stock);
    const effectiveStock = Number.isFinite(rawStock) ? Math.max(0, rawStock) : 0;

    if (effectiveStock <= 0) {
      const nextItems = prev.map((entry) =>
        entry.id === productId ? { ...entry, stock: 0, isUnavailable: true } : entry
      );
      itemsRef.current = nextItems;
      setItems(nextItems);
      if (!silent) {
        notify.error('This product is currently out of stock.');
      }
      return { ok: false, reason: 'out_of_stock', quantity: 0 };
    }

    const capped = Math.min(qty, effectiveStock);

    if (qty > effectiveStock && !silent) {
      notify.error(`Only ${effectiveStock} unit${effectiveStock === 1 ? '' : 's'} available in stock.`);
    }

    const nextItems = prev.map((entry) =>
      entry.id === productId ? { ...entry, stock: effectiveStock, quantity: capped } : entry
    );
    itemsRef.current = nextItems;
    setItems(nextItems);
    return { ok: true, quantity: capped, capped: qty > effectiveStock };
  }, []);

  const incrementQuantity = useCallback(
    (productId, maxStockOverride) => {
      const existing = itemsRef.current.find((entry) => entry.id === productId);
      if (!existing) return { ok: false };
      return updateQuantity(productId, existing.quantity + 1, { maxStockOverride });
    },
    [updateQuantity]
  );

  const decrementQuantity = useCallback(
    (productId) => {
      const existing = itemsRef.current.find((entry) => entry.id === productId);
      if (!existing || existing.quantity <= 1) return { ok: false };
      return updateQuantity(productId, existing.quantity - 1);
    },
    [updateQuantity]
  );

  const removeFromCart = useCallback((productId, { silent = false } = {}) => {
    const prev = itemsRef.current;
    const existing = prev.find((entry) => entry.id === productId);
    if (!existing) return;

    const nextItems = prev.filter((entry) => entry.id !== productId);
    itemsRef.current = nextItems;
    setItems(nextItems);

    if (!silent) {
      notify.info(`Removed ${existing.brand} ${existing.model || existing.name} from cart.`);
    }
  }, []);

  const clearCart = useCallback(
    ({ silent = false } = {}) => {
      if (itemsRef.current.length === 0) return;
      itemsRef.current = [];
      setItems([]);
      cartService.clearStorage(activeCustomerId);
      if (!silent) {
        notify.info('Shopping cart cleared.');
      }
    },
    [activeCustomerId]
  );

  const pricing = useMemo(() => calculateCartPricing(items), [items]);
  const totalItems = pricing.totalQuantity;
  const subtotal = pricing.subtotal;

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      pricing,
      getItemQuantity,
      addToCart,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      removeFromCart,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      pricing,
      getItemQuantity,
      addToCart,
      updateQuantity,
      incrementQuantity,
      decrementQuantity,
      removeFromCart,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

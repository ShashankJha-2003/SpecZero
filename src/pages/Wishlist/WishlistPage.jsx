import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingCart, Trash2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import {
  REVERSIBLE_GREY_STYLE,
  REVERSIBLE_WHITE_STYLE,
  useReversibleButtonPair,
} from '@/hooks/useReversibleButtonPair';
import { cn } from '@/utils/cn';
import { productService } from '@/services/productService';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { Modal } from '@/components/feedback/Modal';
import { ProductCardSkeleton } from '@/components/feedback/SkeletonLoader';
import { WishlistItemCard } from '@/components/cart/WishlistItemCard';

export function WishlistPage() {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const emptyCtaPair = useReversibleButtonPair('wishlist-empty-cta', 'first');
  const {
    wishlistEntries,
    wishlistIds,
    wishlistCount,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();

  const [liveProductsMap, setLiveProductsMap] = useState({});
  const [loading, setLoading] = useState(false);
  const [clearModalOpen, setClearModalOpen] = useState(false);

  useEffect(() => {
    document.title = `Saved Wishlist (${wishlistCount}) | SpecZero`;
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [wishlistCount]);

  const idsKey = useMemo(() => [...wishlistIds].sort().join(','), [wishlistIds]);

  useEffect(() => {
    if (!idsKey) {
      setLiveProductsMap({});
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    const ids = idsKey.split(',').filter(Boolean);

    productService
      .getProductsByIds(ids, { limit: ids.length, signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted) return;
        const map = {};
        list.forEach((item) => {
          map[item.id] = item;
        });
        setLiveProductsMap(map);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [idsKey]);

  const hydratedProducts = useMemo(
    () =>
      wishlistEntries
        .map((entry) => liveProductsMap[entry.id] || entry.snapshot)
        .filter(Boolean),
    [wishlistEntries, liveProductsMap]
  );

  const handleMoveToCart = useCallback(
    (product) => {
      const result = addToCart(product, 1, { silent: false });
      if (result.ok) {
        removeFromWishlist(product.id, { silent: true });
      }
    },
    [addToCart, removeFromWishlist]
  );

  const handleConfirmClear = () => {
    clearWishlist();
    setClearModalOpen(false);
  };

  return (
    <div className="pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-8 sm:space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Wishlist' },
          ]}
        />

        {wishlistCount === 0 ? (
          <Reveal variant="scale-in">
            <div className="glass-card relative mx-auto flex max-w-2xl flex-col items-center overflow-hidden rounded-[var(--radius-card-lg)] px-6 py-14 text-center sm:px-12 sm:py-18">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(36,38,43,0.48),transparent_72%)]"
              />
              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-status-error-border/60 bg-gradient-to-br from-[#2c1230] via-[#1c1646] to-[#0b1328] shadow-[0_0_38px_-8px_rgba(244,63,94,0.5)]">
                <Heart className="h-11 w-11 text-status-error" aria-hidden="true" />
              </div>

              <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
                Saved Wishlist · 0 Items
              </p>
              <h1 className="mt-2.5 font-display text-3xl font-bold text-white sm:text-4xl">
                No Saved Hardware Yet
              </h1>
              <p className="text-body-copy mt-3.5 max-w-lg text-ink-secondary">
                Tap the heart icon on any laptop, workstation, monitor, or GPU to compare
                conditions, monitor INR pricing, and move items into your cart when ready.
              </p>

              <div
                {...emptyCtaPair.groupProps}
                className="mt-8 flex flex-col gap-3.5 sm:flex-row"
              >
                <Button
                  variant={emptyCtaPair.getVariant('first', 'outline')}
                  size="lg"
                  magnetic
                  rightIcon={<ArrowRight className="h-5 w-5" />}
                  {...emptyCtaPair.getInteractionProps('first')}
                  onClick={() => {
                    emptyCtaPair.commitSelection('first');
                    navigate(ROUTES.PRODUCTS);
                  }}
                >
                  Explore Products
                </Button>
                <Link
                  to={ROUTES.CART}
                  {...emptyCtaPair.getInteractionProps('second')}
                  onClick={() => emptyCtaPair.commitSelection('second')}
                  className={cn(
                    'inline-flex h-12 items-center justify-center gap-2 rounded-[var(--radius-control)] px-6 font-sans text-base font-bold transition-all duration-200',
                    emptyCtaPair.isPrimary('second')
                      ? REVERSIBLE_WHITE_STYLE
                      : REVERSIBLE_GREY_STYLE
                  )}
                >
                  <ShoppingCart className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>View Cart</span>
                </Link>
              </div>
            </div>
          </Reveal>
        ) : (
          <>
            {/* Wishlist Header Band */}
            <header className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(36,38,43,0.45),transparent_68%)]"
              />
              <div className="relative flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 className="text-section-heading font-bold text-white">
                    Your Saved <span className="text-gradient-sport">Wishlist</span>
                  </h1>
                  <p className="text-body-copy mt-2 text-ink-secondary">
                    Compare condition grades, check stock, and move items straight to your cart
                    when you are ready.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-[var(--radius-control)] border border-white/15 bg-[#080d1b]/80 px-4 py-2.5 font-mono text-xs font-bold text-white sm:text-sm tabular-nums">
                    {wishlistCount} Saved {wishlistCount === 1 ? 'Product' : 'Products'}
                  </span>

                  <button
                    type="button"
                    onClick={() => setClearModalOpen(true)}
                    className="inline-flex h-10.5 items-center gap-2 rounded-[var(--radius-control)] border border-white/16 bg-white/[0.04] px-4 text-sm font-semibold text-ink-secondary transition-all hover:border-status-error-border hover:bg-status-error-bg hover:text-status-error cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Clear Wishlist</span>
                  </button>
                </div>
              </div>
            </header>

            {loading && hydratedProducts.length === 0 ? (
              <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: Math.min(wishlistCount, 4) }).map((_, idx) => (
                  <ProductCardSkeleton key={idx} />
                ))}
              </div>
            ) : (
              <section
                aria-label="Saved wishlist products"
                className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              >
                {hydratedProducts.map((product, index) => (
                  <Reveal key={product.id} delayMs={(index % 4) * 70} className="h-full">
                    <WishlistItemCard
                      product={product}
                      onRemove={removeFromWishlist}
                      onMoveToCart={handleMoveToCart}
                    />
                  </Reveal>
                ))}
              </section>
            )}
          </>
        )}
      </div>

      {/* Clear Wishlist Confirmation Modal */}
      <Modal
        isOpen={clearModalOpen}
        onClose={() => setClearModalOpen(false)}
        title="Clear Saved Wishlist?"
        description="This removes all saved products from your local wishlist."
        footer={
          <div className="flex items-center justify-end gap-3">
            <Button variant="outline" size="sm" onClick={() => setClearModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleConfirmClear}>
              Yes, Clear Wishlist
            </Button>
          </div>
        }
      >
        <p className="text-sm text-ink-secondary">
          You have <strong className="text-white">{wishlistCount}</strong> saved{' '}
          {wishlistCount === 1 ? 'product' : 'products'} in your wishlist.
        </p>
      </Modal>
    </div>
  );
}

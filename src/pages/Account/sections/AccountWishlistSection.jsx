import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { WishlistItemCard } from '@/components/cart/WishlistItemCard';
import { EmptyState } from '@/components/feedback/EmptyState';

export function AccountWishlistSection({
  products = [],
  onRemove,
  onMoveToCart,
}) {
  return (
    <section className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            Saved Hardware
          </p>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            My Wishlist
          </h2>
        </div>

        <Link
          to={ROUTES.WISHLIST}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan hover:text-white"
        >
          <span>Full Wishlist Page</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Heart}
            title="Your wishlist is empty"
            description="Save laptops, monitors, or components while browsing to compare conditions and move them to your cart later."
          />
          <div className="mt-4 text-center">
            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:text-white"
            >
              <span>Explore Products</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <WishlistItemCard
              key={product.id}
              product={product}
              onRemove={onRemove}
              onMoveToCart={onMoveToCart}
            />
          ))}
        </div>
      )}
    </section>
  );
}

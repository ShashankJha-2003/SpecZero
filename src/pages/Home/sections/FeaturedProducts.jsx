import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductCardSkeleton } from '@/components/feedback/SkeletonLoader';
import { EmptyState } from '@/components/feedback/EmptyState';

export function FeaturedProducts({ products = [], loading = false }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart, getItemQuantity } = useCart();

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="band-featured overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            titleId="featured-products-heading"
            title="Featured"
            highlight="Picks"
            description="Popular business laptops, workstation towers, monitors, and graphics cards currently in stock."
            action={
              <Link
                to={ROUTES.PRODUCTS}
                className="group inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-6 py-3.5 font-[var(--font-display)] text-[16px] font-semibold text-white transition-all hover:bg-brand-cobalt hover:shadow-[var(--shadow-glow-blue)]"
              >
                <span>View All Products</span>
                <ArrowRight
                  className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        {loading ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <ProductCardSkeleton key={index} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="No featured items listed yet"
              description="Featured stock will appear here as new units are added."
            />
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {products.map((product, index) => (
              <Reveal key={product.id} variant="scale-in" delayMs={index * 110} className="h-full">
                <ProductCard
                  product={product}
                  actionVariant="details"
                  enableTilt
                  isWishlisted={isWishlisted(product.id)}
                  cartQuantity={getItemQuantity(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onAddToCart={(item) => addToCart(item, 1)}
                />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

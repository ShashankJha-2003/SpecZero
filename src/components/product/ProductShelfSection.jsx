import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { ProductCard } from './ProductCard';

/**
 * Reusable product shelf used for Related Products and Recently Viewed Products.
 */
export function ProductShelfSection({
  id,
  eyebrow,
  title,
  highlight = '',
  description = '',
  products = [],
  action = null,
  className = '',
}) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart, getItemQuantity } = useCart();

  if (!products.length) return null;

  return (
    <section aria-labelledby={id} className={className}>
      <Reveal>
        <SectionHeading
          titleId={id}
          eyebrow={eyebrow}
          title={title}
          highlight={highlight}
          description={description}
          action={action}
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-6 sm:gap-y-11 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-12">
        {products.map((item, index) => (
          <Reveal key={item.id} delayMs={index * 75} className="h-full">
            <ProductCard
              product={item}
              actionVariant="details"
              enableTilt
              compactMobile
              isWishlisted={isWishlisted(item.id)}
              cartQuantity={getItemQuantity(item.id)}
              onToggleWishlist={toggleWishlist}
              onAddToCart={(prod) => addToCart(prod, 1)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

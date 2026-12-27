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

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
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

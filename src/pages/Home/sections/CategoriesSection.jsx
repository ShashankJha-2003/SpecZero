import { Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { EmptyState } from '@/components/feedback/EmptyState';

const CircularProductGallery3D = lazy(
  () => import('@/components/three/CircularProductGallery3D')
);

const getCategoryLink = (category) =>
  category?.slug
    ? `${ROUTES.PRODUCTS}?category=${encodeURIComponent(category.slug)}`
    : ROUTES.CATEGORIES;

function CategoryGallery3DSkeleton() {
  return (
    <div
      aria-label="Loading 3D category showcase"
      className="mx-auto flex h-[360px] w-full flex-col items-center justify-center gap-5 sm:h-[430px] lg:h-[490px]"
    >
      <div className="h-11 w-11 animate-spin rounded-full border-2 border-[#303744] border-t-[#3984ff]" />
      <div className="h-6 w-56 animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  );
}

export function CategoriesSection({ categories = [], loading = false }) {
  return (
    <section
      aria-labelledby="categories-heading"
      className="band-categories overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            titleId="categories-heading"
            title="Shop by"
            highlight="Category"
            description="Browse laptops, desktop towers, monitors, graphics cards, memory, and desk gear."
            action={
              <Link
                to={ROUTES.CATEGORIES}
                className="group inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border border-white/18 bg-[#181a1f]/90 px-6 py-3.5 font-sans text-[16px] font-bold text-white transition-all hover:border-white/48 hover:bg-[#24262b] hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)]"
              >
                <span>All Categories</span>
                <ArrowRight
                  className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        {loading ? (
          <div className="mt-10">
            <CategoryGallery3DSkeleton />
          </div>
        ) : categories.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="No categories available yet"
              description="Product categories will appear here once loaded."
            />
          </div>
        ) : (
          <div className="mt-2 lg:mt-3">
            <Suspense fallback={<CategoryGallery3DSkeleton />}>
              <CircularProductGallery3D
                products={categories}
                variant="categories"
                getItemLink={getCategoryLink}
                ariaLabel="Shop by Category 3D circular showcase"
                hintText="Drag 360° to inspect · Click category name to browse"
                prevLabel="Previous 3D category"
                nextLabel="Next 3D category"
              />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
}

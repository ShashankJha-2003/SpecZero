import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { EmptyState } from '@/components/feedback/EmptyState';
import { LazyGallery3D } from '@/components/three/LazyGallery3D';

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
      <div className="container-ironspec py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            titleId="categories-heading"
            title="Shop by"
            highlight="Category"
            description="Browse laptops, desktop towers, monitors, graphics cards, memory, and desk gear."
            action={
              <Link
                to={ROUTES.CATEGORIES}
                className="group inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-[#303744] bg-[#14171f]/90 px-5 font-sans text-[14.5px] font-semibold text-[#e8ecf4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#192338] hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(57,132,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
              >
                <span>All Categories</span>
                <ArrowRight
                  className="h-4 w-4 text-[#929baa] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#20c5e8]"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        {loading ? (
          <div className="mt-8">
            <CategoryGallery3DSkeleton />
          </div>
        ) : categories.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No categories available yet"
              description="Product categories will appear here once loaded."
            />
          </div>
        ) : (
          <div className="mt-4 lg:mt-5">
            <LazyGallery3D
              fallback={<CategoryGallery3DSkeleton />}
              products={categories}
              variant="categories"
              getItemLink={getCategoryLink}
              ariaLabel="Shop by Category 3D circular showcase"
              hintText="Drag 360° to inspect · Click category name to browse"
              prevLabel="Previous 3D category"
              nextLabel="Next 3D category"
            />
          </div>
        )}
      </div>
    </section>
  );
}

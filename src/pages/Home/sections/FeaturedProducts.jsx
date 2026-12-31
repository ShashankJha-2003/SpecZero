import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { EmptyState } from '@/components/feedback/EmptyState';
import { LazyGallery3D } from '@/components/three/LazyGallery3D';

function Gallery3DSkeleton() {
  return (
    <div
      aria-label="Loading 3D showcase"
      className="mx-auto flex h-[360px] w-full flex-col items-center justify-center gap-5 sm:h-[430px] lg:h-[490px]"
    >
      <div className="h-11 w-11 animate-spin rounded-full border-2 border-[#303744] border-t-[#3984ff]" />
      <div className="h-6 w-64 animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  );
}

export function FeaturedProducts({ products = [], loading = false }) {
  return (
    <section
      aria-labelledby="featured-products-heading"
      className="band-featured overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            titleId="featured-products-heading"
            title="Featured"
            highlight="Picks"
            description="Popular business laptops, workstation towers, monitors, and graphics cards currently in stock."
            action={
              <Link
                to={ROUTES.PRODUCTS}
                className="group inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-[#303744] bg-[#14171f]/90 px-5 font-sans text-[14.5px] font-semibold text-[#e8ecf4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#192338] hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(57,132,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
              >
                <span>View All Products</span>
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
            <Gallery3DSkeleton />
          </div>
        ) : products.length === 0 ? (
          <div className="mt-8">
            <EmptyState
              title="No featured items listed yet"
              description="Featured stock will appear here as new units are added."
            />
          </div>
        ) : (
          <div className="mt-4 lg:mt-5">
            <LazyGallery3D
              fallback={<Gallery3DSkeleton />}
              products={products}
              variant="featured"
              ariaLabel="Featured Picks 3D circular showcase"
            />
          </div>
        )}
      </div>
    </section>
  );
}

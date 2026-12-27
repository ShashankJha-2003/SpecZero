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

export function RecentlyAdded({ products = [], loading = false }) {
  return (
    <section
      aria-labelledby="recently-added-heading"
      className="band-recent overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-20 lg:py-28">
        <Reveal>
          <SectionHeading
            titleId="recently-added-heading"
            title="Just"
            highlight="Added"
            description="Latest laptops, NVMe drives, mice, and docks recently added to our catalogue."
            action={
              <Link
                to={ROUTES.PRODUCTS}
                className="group inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border border-white/18 bg-[#181a1f]/90 px-6 py-3.5 font-sans text-[16px] font-bold text-white transition-all hover:border-white/48 hover:bg-[#24262b] hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.85)]"
              >
                <span>Browse Full Catalogue</span>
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
            <Gallery3DSkeleton />
          </div>
        ) : products.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title="No new arrivals right now"
              description="Check back soon as fresh stock is listed."
            />
          </div>
        ) : (
          <div className="mt-2 lg:mt-3">
            <Suspense fallback={<Gallery3DSkeleton />}>
              <CircularProductGallery3D
                products={products}
                variant="recent"
                ariaLabel="Just Added 3D circular showcase"
              />
            </Suspense>
          </div>
        )}
      </div>
    </section>
  );
}

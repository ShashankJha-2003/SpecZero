import { Link } from 'react-router-dom';
import { ArrowRight, Layers } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { CategoryCard } from '@/components/category/CategoryCard';
import { CategoryCardSkeleton } from '@/components/feedback/SkeletonLoader';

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
                className="group inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-6 py-3.5 font-[var(--font-display)] text-[16px] font-semibold text-white transition-all hover:bg-brand-cobalt hover:shadow-[var(--shadow-glow-blue)]"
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
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {Array.from({ length: 8 }).map((_, index) => (
              <CategoryCardSkeleton key={index} />
            ))}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:gap-7">
            {categories.map((category, index) => (
              <Reveal
                key={category.id || category.slug}
                variant="scale-in"
                delayMs={(index % 4) * 75}
                className="h-full"
              >
                <CategoryCard category={category} variant="image" />
              </Reveal>
            ))}

            <Reveal variant="scale-in" delayMs={225} className="h-full">
              <Link
                to={ROUTES.CATEGORIES}
                className="glass-card glass-card-hover group relative flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[var(--radius-card)] border-brand-cobalt-border/55 bg-gradient-to-br from-[#193078]/75 via-[#271b68]/75 to-[#0c142c]/95 p-7"
              >
                <div className="relative">
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-[var(--radius-control)] border border-brand-cyan/45 bg-brand-cobalt/25 text-brand-cyan transition-all duration-200 group-hover:scale-105 group-hover:bg-brand-cobalt group-hover:text-white">
                    <Layers className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-[var(--font-display)] text-[24px] font-bold leading-snug text-white">
                    View All Categories
                  </h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-slate-200">
                    Explore every subcategory including business laptops, workstation PCs, 4K
                    monitors, NVIDIA &amp; AMD GPUs, DDR4/DDR5 RAM, and NVMe SSDs.
                  </p>
                </div>

                <div className="relative mt-6 flex items-center justify-between border-t border-white/15 pt-4 font-[var(--font-display)] text-[16px] font-semibold text-white">
                  <span className="group-hover:text-brand-cyan transition-colors">
                    Browse All
                  </span>
                  <ArrowRight
                    className="h-5 w-5 text-brand-cyan transition-transform duration-200 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}

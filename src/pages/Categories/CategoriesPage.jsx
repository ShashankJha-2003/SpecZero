import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, SlidersHorizontal } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { categoryService } from '@/services/categoryService';
import { formatCurrency } from '@/utils/formatters';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Reveal } from '@/components/common/Reveal';
import { CategoryIcon } from '@/components/category/CategoryIcon';
import { CategoryCardSkeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorState } from '@/components/feedback/ErrorState';
import { cn } from '@/utils/cn';

const CONDITION_QUICK_LINKS = [
  {
    key: PRODUCT_CONDITIONS.EXCELLENT,
    param: 'excellent',
    accent: 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300',
  },
  {
    key: PRODUCT_CONDITIONS.GOOD,
    param: 'good',
    accent: 'border-sky-400/40 bg-sky-500/10 text-sky-300',
  },
  {
    key: PRODUCT_CONDITIONS.FAIR,
    param: 'fair',
    accent: 'border-amber-400/40 bg-amber-500/10 text-amber-300',
  },
];

export function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadNonce, setReloadNonce] = useState(0);

  useEffect(() => {
    document.title = 'Hardware Categories | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    categoryService
      .getCategories({ signal: controller.signal })
      .then((list) => {
        if (controller.signal.aborted) return;
        setCategories(Array.isArray(list) ? list : []);
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted) return;
        setError(err?.message || 'Unable to load hardware categories.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [reloadNonce]);

  const totalUnits = categories.reduce((sum, cat) => sum + (cat.itemCount || 0), 0);
  const totalSubcategories = categories.reduce(
    (sum, cat) => sum + (cat.subcategories?.length || 0),
    0
  );

  return (
    <div className="overflow-x-clip pb-20 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-8 sm:space-y-10">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'Categories' },
          ]}
        />

        {/* Header Hero Band */}
        <header className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(120,70,232,0.22),transparent_68%)]"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-section-title font-extrabold text-white">
                Browse Hardware <span className="text-gradient-sport">Categories</span>
              </h1>

              <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary">
                Jump straight into laptops, desktop towers, monitors, graphics cards, memory
                kits, and workspace accessories by subcategory.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-[var(--radius-control)] border border-white/15 bg-[#080d1b]/75 px-4 py-2.5 font-mono text-xs text-ink-secondary sm:text-sm tabular-nums">
                <span className="font-bold text-white">{categories.length}</span> Categories ·{' '}
                <span className="font-bold text-brand-cyan">{totalSubcategories}</span>{' '}
                Subcategories · <span className="font-bold text-white">{totalUnits}</span> Listed
                Units
              </div>

              <Link
                to={ROUTES.PRODUCTS}
                className="inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] bg-gradient-to-r from-[#3478ff] to-[#6842e8] px-5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(52,120,255,0.65)] transition-all hover:brightness-110"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Full Filterable Catalogue</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Category + Subcategory Cards Grid */}
        {error ? (
          <ErrorState
            title="Unable to load categories"
            message={error}
            onRetry={() => setReloadNonce((n) => n + 1)}
          />
        ) : loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <CategoryCardSkeleton key={idx} />
            ))}
          </div>
        ) : (
          <section
            aria-label="All hardware categories"
            className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {categories.map((category, index) => {
              const categoryHref = `${ROUTES.PRODUCTS}?category=${encodeURIComponent(
                category.slug
              )}`;
              return (
                <Reveal
                  key={category.id || category.slug}
                  variant="scale-in"
                  delayMs={(index % 3) * 80}
                  className="h-full"
                >
                <article
                  className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)]"
                >
                  {/* Visual Media Header */}
                  <Link
                    to={categoryHref}
                    className={cn(
                      'relative block aspect-[16/10] w-full overflow-hidden border-b border-white/10',
                      category.isCutout
                        ? 'hardware-studio-stage flex items-center justify-center p-5 sm:p-6'
                        : 'bg-[#070b18]'
                    )}
                  >
                    {category.image ? (
                      category.isCutout ? (
                        <img
                          src={category.image}
                          alt={category.name}
                          loading="lazy"
                          className="hardware-cutout-float max-h-full max-w-full object-contain transition-transform duration-500 ease-[var(--ease-apple)] group-hover:-translate-y-1.5 group-hover:scale-[1.08]"
                        />
                      ) : (
                        <>
                          <img
                            src={category.image}
                            alt={category.name}
                            loading="lazy"
                            className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-[1.06]"
                          />
                          <div
                            aria-hidden="true"
                            className="absolute inset-0 bg-gradient-to-t from-[#080d1b] via-[#080d1b]/45 to-transparent"
                          />
                        </>
                      )
                    ) : null}

                    <div className="absolute left-4 top-4 flex items-center gap-2">
                      <CategoryIcon iconKey={category.iconKey} size="sm" variant="navy" />
                      <span className="rounded-[var(--radius-badge)] border border-white/20 bg-[#080d1b]/80 px-2.5 py-1 font-mono text-xs font-bold text-white backdrop-blur-md tabular-nums">
                        {category.itemCount} {category.itemCount === 1 ? 'unit' : 'units'}
                      </span>
                    </div>

                    {category.startingPrice ? (
                      <div className="absolute bottom-3.5 right-4 rounded-[var(--radius-badge)] border border-brand-cobalt-border bg-[#080d1b]/85 px-3 py-1 font-mono text-xs font-bold text-brand-cyan backdrop-blur-md tabular-nums">
                        From {formatCurrency(category.startingPrice)}
                      </div>
                    ) : null}
                  </Link>

                  {/* Body + Subcategory Navigation */}
                  <div className="flex flex-1 flex-col p-6">
                    <Link
                      to={categoryHref}
                      className="font-[var(--font-display)] text-2xl font-bold text-white transition-colors group-hover:text-brand-cyan"
                    >
                      {category.name}
                    </Link>

                    <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                      {category.description}
                    </p>

                    {/* Clickable Subcategory Chips */}
                    {category.subcategories?.length ? (
                      <div className="mt-5">
                        <p className="mb-2.5 font-mono text-[11px] font-bold uppercase tracking-widest text-ink-muted">
                          Subcategories
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {category.subcategories.map((sub) => (
                            <Link
                              key={sub.slug}
                              to={`${ROUTES.PRODUCTS}?category=${encodeURIComponent(
                                category.slug
                              )}&subcategory=${encodeURIComponent(sub.slug)}`}
                              className="inline-flex items-center gap-1.5 rounded-full border border-brand-violet-border/60 bg-white/[0.045] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-all hover:border-brand-cyan hover:bg-brand-cobalt/25 hover:text-white"
                            >
                              <span>{sub.name}</span>
                              <span className="font-mono text-[11px] text-brand-cyan tabular-nums">
                                ({sub.itemCount ?? 0})
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : null}

                    {/* Footer Action */}
                    <div className="mt-auto border-t border-white/10 pt-5">
                      <Link
                        to={categoryHref}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan transition-colors hover:text-white"
                      >
                        <span>Explore All {category.name}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
                </Reveal>
              );
            })}
          </section>
        )}

        {/* Quick Browse by Physical Condition Grade */}
        <section
          aria-labelledby="condition-browse-heading"
          className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-brand-cyan">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Shop by Physical Condition</span>
              </div>
              <h2
                id="condition-browse-heading"
                className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-white"
              >
                Transparent Grading Across Every Category
              </h2>
            </div>
            <Link
              to={ROUTES.PRODUCTS}
              className="text-sm font-semibold text-brand-cyan hover:underline"
            >
              Compare all grades in catalogue →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {CONDITION_QUICK_LINKS.map((item) => {
              const meta = CONDITION_CONFIG[item.key];
              return (
                <Link
                  key={item.key}
                  to={`${ROUTES.PRODUCTS}?condition=${item.param}`}
                  className="group flex flex-col justify-between rounded-[var(--radius-control)] border border-white/12 bg-white/[0.03] p-5 transition-all hover:border-brand-cobalt/70 hover:bg-white/[0.06]"
                >
                  <div>
                    <span
                      className={cn(
                        'inline-flex items-center rounded-[var(--radius-badge)] border px-2.5 py-1 font-mono text-xs font-bold',
                        item.accent
                      )}
                    >
                      {meta.label} · {meta.gradeCode}
                    </span>
                    <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                      {meta.shortSummary}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white group-hover:text-brand-cyan">
                    <span>Filter {meta.label} hardware</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

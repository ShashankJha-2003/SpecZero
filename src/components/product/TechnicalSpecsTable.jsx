import { Cpu } from 'lucide-react';
import { CategoryIcon } from '@/components/category/CategoryIcon';
import { cn } from '@/utils/cn';

/**
 * Reusable category-aware technical specifications table.
 * Renders rows dynamically from the product record — never hardcoded identically.
 */
export function TechnicalSpecsTable({
  specs = [],
  categoryName = 'Hardware',
  iconKey = 'laptop',
  className = '',
}) {
  return (
    <section
      aria-labelledby="technical-specs-heading"
      className={cn('glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8', className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
        <div className="flex items-center gap-3.5">
          <CategoryIcon iconKey={iconKey} size="md" variant="navy" />
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
              {categoryName} Specifications
            </p>
            <h2
              id="technical-specs-heading"
              className="font-display text-2xl font-bold text-[#e8ecf4] sm:text-[28px]"
            >
              Technical Specifications
            </h2>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-ink-muted">
          <Cpu className="h-3.5 w-3.5 text-brand-cobalt-light" aria-hidden="true" />
          <span>{specs.length} Recorded Attributes</span>
        </span>
      </div>

      {specs.length === 0 ? (
        <p className="mt-5 text-base text-ink-muted">
          Detailed technical specifications for this listing have not been recorded yet.
        </p>
      ) : (
        <dl className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {specs.map((spec) => (
            <div
              key={spec.key || spec.label}
              className="rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] px-4.5 py-4 transition-colors hover:border-brand-cobalt/45 hover:bg-white/[0.055]"
            >
              <dt className="font-sans text-xs font-medium uppercase tracking-wider text-[#3984ff]">
                {spec.label}
              </dt>
              <dd className="mt-1.5 font-sans text-[16px] font-medium leading-snug text-[#929baa] sm:text-[17px]">
                {spec.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

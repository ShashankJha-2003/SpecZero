import { CheckCircle2, Compass, FileText, Info } from 'lucide-react';
import { cn } from '@/utils/cn';

export function ProductDescriptionSection({
  descriptionDetails,
  productName = '',
  className = '',
}) {
  if (!descriptionDetails) return null;

  const {
    overview = '',
    highlights = [],
    suitability = [],
    importantNotes = [],
  } = descriptionDetails;

  return (
    <section
      aria-labelledby="product-description-heading"
      className={cn('glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8 lg:p-10', className)}
    >
      <div className="border-b border-white/12 pb-5">
        <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Product Overview &amp; Usage Notes</span>
        </div>
        <h2
          id="product-description-heading"
          className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl"
        >
          About {productName || 'This Hardware'}
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Overview & Main Highlights */}
        <div className="space-y-6 lg:col-span-7">
          {overview ? (
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                Product Overview
              </h3>
              <p className="text-body-copy mt-2.5 text-ink-secondary">{overview}</p>
            </div>
          ) : null}

          {highlights.length > 0 ? (
            <div>
              <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                Main Features
              </h3>
              <ul className="mt-3 space-y-3">
                {highlights.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-[16px] leading-relaxed text-slate-200"
                  >
                    <CheckCircle2
                      className="mt-1 h-5 w-5 shrink-0 text-brand-cyan"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        {/* Right: Usage Suitability & Transparent Second-Hand Information */}
        <div className="space-y-6 lg:col-span-5">
          {suitability.length > 0 ? (
            <div className="rounded-[var(--radius-card)] border border-brand-cobalt-border/45 bg-brand-cobalt-soft/60 p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan">
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Recommended Usage Suitability</span>
              </div>
              <div className="mt-3.5 flex flex-wrap gap-2">
                {suitability.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-brand-cobalt-border bg-[#0b1530]/85 px-3.5 py-1.5 text-sm font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {importantNotes.length > 0 ? (
            <div className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                <Info className="h-4 w-4 text-brand-cobalt-light" aria-hidden="true" />
                <span>Important Product Information</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                {importantNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-violet-electric"
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

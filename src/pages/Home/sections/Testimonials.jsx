import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Headphones, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { SectionHeading } from '@/components/common/SectionHeading';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { Reveal } from '@/components/common/Reveal';

const CONDITION_GUIDE_ITEMS = [
  {
    key: PRODUCT_CONDITIONS.EXCELLENT,
    param: 'excellent',
    expectation: 'Clean body and screen with minimal visible wear — ideal for client-facing work.',
  },
  {
    key: PRODUCT_CONDITIONS.GOOD,
    param: 'good',
    expectation: 'Light cosmetic marks from normal office use; display, ports, and internals tested.',
  },
  {
    key: PRODUCT_CONDITIONS.FAIR,
    param: 'fair',
    expectation: 'Visible exterior scuffs or housing wear priced lower for maximum performance per rupee.',
  },
];

export function Testimonials({ testimonials = [] }) {
  const realReviews = testimonials.filter((item) => !item.isPlaceholder);

  if (realReviews.length > 0) {
    return (
      <section
        aria-labelledby="testimonials-heading"
        className="band-testimonials overflow-x-clip border-b border-white/[0.05]"
      >
        <div className="container-ironspec py-20 lg:py-26">
          <Reveal>
            <SectionHeading
              titleId="testimonials-heading"
              title="Customer"
              highlight="Reviews"
              description="Feedback from verified SpecZero buyers."
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {realReviews.map((item, index) => (
              <Reveal key={item.id} delayMs={index * 105} className="h-full">
                <figure className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-[var(--radius-card)] p-8 sm:p-9">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-cobalt to-brand-violet-electric"
                  />
                  <div className="pl-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border bg-brand-violet-soft text-brand-cyan">
                      <MessageSquareQuote className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <blockquote className="text-body-copy mt-5 font-normal text-ink-secondary">
                      {item.quote}
                    </blockquote>
                  </div>

                  <figcaption className="mt-7 border-t border-white/10 pl-3 pt-4">
                    <p className="font-[var(--font-display)] text-lg font-bold text-white">
                      {item.author}
                    </p>
                    <p className="mt-1 text-sm font-medium text-ink-muted">
                      {item.role}
                      {item.category ? ` · ${item.category}` : ''}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="buying-guide-heading"
      className="band-testimonials overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-20 lg:py-26">
        <Reveal>
          <SectionHeading
            titleId="buying-guide-heading"
            title="Condition Grading &"
            highlight="Buying Guide"
            description="Every second-hand unit is functionally checked and assigned a clear Grade A, B, or C cosmetic rating so you know exactly what arrives."
            action={
              <Link
                to={ROUTES.ABOUT}
                className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-5 py-3 font-[var(--font-display)] text-[15px] font-semibold text-white transition-all hover:bg-brand-cobalt hover:shadow-[var(--shadow-glow-blue)]"
              >
                <span>Our Inspection Process</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-7">
          {CONDITION_GUIDE_ITEMS.map((item, index) => {
            const meta = CONDITION_CONFIG[item.key];
            return (
              <Reveal key={item.key} variant="scale-in" delayMs={index * 105} className="h-full">
                <article className="glass-card glass-card-hover flex h-full flex-col justify-between rounded-[var(--radius-card)] p-7 sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <ConditionBadge condition={item.key} size="md" showGradeCode />
                      <ShieldCheck className="h-5 w-5 text-brand-cyan/80" aria-hidden="true" />
                    </div>

                    <p className="mt-5 font-[var(--font-display)] text-lg font-bold text-white">
                      {meta.shortSummary}
                    </p>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-secondary">
                      {item.expectation}
                    </p>

                    <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-status-success">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Power, display, ports &amp; storage checked</span>
                    </p>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    <Link
                      to={`${ROUTES.PRODUCTS}?condition=${item.param}`}
                      className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-brand-cyan transition-colors hover:text-white"
                    >
                      <span>Browse {meta.label} Hardware</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover/link:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Concise Pre-Purchase Compatibility & Support Bar */}
        <Reveal delayMs={120}>
          <div className="glass-card mt-8 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-card-lg)] p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border bg-brand-violet-soft text-brand-cyan">
                <Headphones className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-[var(--font-display)] text-xl font-bold text-white">
                  Need help checking RAM, SSD, or GPU compatibility?
                </h3>
                <p className="mt-1 max-w-2xl text-[15px] text-ink-secondary">
                  Send us your system model or workload before ordering and our team will point
                  you to compatible stock.
                </p>
              </div>
            </div>

            <Link
              to={ROUTES.CONTACT}
              className="group inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-brand-cobalt-border bg-brand-cobalt-soft px-6 font-[var(--font-display)] text-[15px] font-semibold text-white transition-all hover:bg-brand-cobalt hover:shadow-[var(--shadow-glow-blue)]"
            >
              <span>Ask Our Team</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

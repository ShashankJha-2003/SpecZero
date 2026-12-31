import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Headphones, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

const CONDITION_GUIDE_ITEMS = [
  {
    key: PRODUCT_CONDITIONS.EXCELLENT,
    letter: 'A',
    param: 'excellent',
    expectation: 'Clean body and screen with minimal visible wear — ideal for client-facing work.',
    accentText: 'text-[#4ade80]',
    accentBar: 'from-[#22c55e] to-[#4ade80]',
    accentLink: 'text-[#4ade80] hover:text-white',
    glowBg:
      'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(34, 197, 94, 0.16) 0%, rgba(34, 197, 94, 0.04) 48%, transparent 78%)',
    dotColor: 'bg-[#22c55e] shadow-[0_0_12px_rgba(34,197,94,0.85)]',
  },
  {
    key: PRODUCT_CONDITIONS.GOOD,
    letter: 'B',
    param: 'good',
    expectation: 'Light cosmetic marks from normal office use; display, ports, and internals tested.',
    accentText: 'text-[#3984ff]',
    accentBar: 'from-[#2457d6] to-[#3984ff]',
    accentLink: 'text-[#3984ff] hover:text-white',
    glowBg:
      'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(57, 132, 255, 0.18) 0%, rgba(32, 197, 232, 0.05) 48%, transparent 78%)',
    dotColor: 'bg-[#3984ff] shadow-[0_0_12px_rgba(57,132,255,0.85)]',
  },
  {
    key: PRODUCT_CONDITIONS.FAIR,
    letter: 'C',
    param: 'fair',
    expectation: 'Visible exterior scuffs or housing wear priced lower for maximum performance per rupee.',
    accentText: 'text-[#fbbf24]',
    accentBar: 'from-[#d97706] to-[#fbbf24]',
    accentLink: 'text-[#fbbf24] hover:text-white',
    glowBg:
      'radial-gradient(ellipse 85% 65% at 50% 0%, rgba(245, 158, 11, 0.16) 0%, rgba(245, 158, 11, 0.04) 48%, transparent 78%)',
    dotColor: 'bg-[#f59e0b] shadow-[0_0_12px_rgba(245,158,11,0.85)]',
  },
];

export function Testimonials({ testimonials = [] }) {
  const [hoveredGrade, setHoveredGrade] = useState(null);
  const realReviews = testimonials.filter((item) => !item.isPlaceholder);

  if (realReviews.length > 0) {
    return (
      <section
        aria-labelledby="testimonials-heading"
        className="band-testimonials overflow-x-clip border-b border-white/[0.06]"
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
                    <p className="font-display text-lg font-bold text-white">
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
      className="band-testimonials overflow-x-clip border-b border-white/[0.06]"
    >
      <div className="container-ironspec py-16 sm:py-20 lg:py-24">
        <Reveal>
          <SectionHeading
            titleId="buying-guide-heading"
            title="Condition Grading &"
            highlight="Buying Guide"
            description="Every second-hand unit is functionally checked and assigned a clear Grade A, B, or C cosmetic rating so you know exactly what arrives."
            action={
              <Link
                to={ROUTES.ABOUT}
                className="group inline-flex h-11 items-center gap-2 rounded-[var(--radius-control)] border border-[#303744] bg-[#14171f]/90 px-5 font-sans text-[14.5px] font-semibold text-[#e8ecf4] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3984ff]/70 hover:bg-[#192338] hover:text-white hover:shadow-[0_10px_24px_-10px_rgba(57,132,255,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
              >
                <span>Our Inspection Process</span>
                <ArrowRight
                  className="h-4 w-4 text-[#929baa] transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#20c5e8]"
                  aria-hidden="true"
                />
              </Link>
            }
          />
        </Reveal>

        {/* INTERACTIVE CONDITION SPECTRUM (THREE OPEN COLUMNS, ZERO RECTANGULAR CARDS) */}
        <div className="mt-10 lg:mt-12">
          {/* Continuous Spectrum Rail: Green -> Blue -> Amber */}
          <div
            aria-hidden="true"
            className="hidden h-[2px] w-full overflow-hidden rounded-full bg-white/[0.07] md:grid md:grid-cols-3"
          >
            {CONDITION_GUIDE_ITEMS.map((item) => {
              const isHighlighted = hoveredGrade === item.key;
              return (
                <span
                  key={item.key}
                  className={cn(
                    'block h-full bg-gradient-to-r transition-opacity duration-400',
                    item.accentBar,
                    hoveredGrade === null
                      ? 'opacity-75'
                      : isHighlighted
                        ? 'opacity-100'
                        : 'opacity-25'
                  )}
                />
              );
            })}
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.08] md:grid-cols-3 md:divide-y-0">
            {CONDITION_GUIDE_ITEMS.map((item, index) => {
              const meta = CONDITION_CONFIG[item.key];
              const isHighlighted = hoveredGrade === item.key;
              const isDimmed = hoveredGrade !== null && !isHighlighted;

              return (
                <Reveal key={item.key} variant="fade-up" delayMs={index * 95} className="h-full">
                  <article
                    onMouseEnter={() => setHoveredGrade(item.key)}
                    onMouseLeave={() => setHoveredGrade(null)}
                    onFocus={() => setHoveredGrade(item.key)}
                    onBlur={() => setHoveredGrade(null)}
                    className={cn(
                      'group relative flex h-full flex-col justify-between py-8 transition-all duration-400 ease-[var(--ease-apple)] md:px-7 md:py-9 lg:px-9',
                      isDimmed ? 'opacity-75' : 'opacity-100'
                    )}
                  >
                    {/* Subtle vertical hairline separator between desktop/tablet columns */}
                    {index > 0 ? (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-4 left-0 hidden w-px bg-gradient-to-b from-white/[0.12] via-white/[0.07] to-transparent md:block"
                      />
                    ) : null}

                    {/* Mobile top accent bar for each grade */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'mb-5 block h-[2px] w-14 rounded-full bg-gradient-to-r md:hidden',
                        item.accentBar
                      )}
                    />

                    {/* Restrained Grade-Coloured Hover Illumination */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-0 transition-opacity duration-500 ease-[var(--ease-apple)]',
                        isHighlighted ? 'opacity-100' : 'opacity-0'
                      )}
                      style={{ background: item.glowBg }}
                    />

                    <div className="relative z-10">
                      {/* Large Prominent A / B / C Grade Typography + Label */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <span
                            className={cn(
                              'w-12 text-center font-display text-5xl font-extrabold leading-none tracking-tighter transition-transform duration-400 ease-[var(--ease-apple)] xl:w-14 xl:text-6xl',
                              item.accentText,
                              isHighlighted && 'scale-105'
                            )}
                          >
                            {item.letter}
                          </span>
                          <div>
                            <span className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.16em] text-[#929baa] uppercase">
                              <span
                                aria-hidden="true"
                                className={cn('inline-block h-2 w-2 rounded-full', item.dotColor)}
                              />
                              {meta.gradeCode}
                            </span>
                            <h3 className="mt-1 font-display text-[22px] font-bold leading-tight text-[#f5f6fa] xl:text-[24px]">
                              {meta.label}
                            </h3>
                          </div>
                        </div>

                        <ShieldCheck
                          strokeWidth={1.75}
                          className={cn(
                            'h-5 w-5 shrink-0 opacity-75 transition-opacity duration-300 group-hover:opacity-100',
                            item.accentText
                          )}
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-5 font-display text-[16.5px] font-semibold leading-snug text-[#e8ecf4]">
                        {meta.shortSummary}
                      </p>
                      <p className="mt-2 font-sans text-[14.5px] leading-relaxed text-[#b8c0cc] xl:text-[15px]">
                        {item.expectation}
                      </p>
                    </div>

                    <div className="relative z-10 mt-6 flex flex-col gap-5">
                      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1.5 font-sans text-xs font-medium text-[#b8c0cc]">
                        <CheckCircle2
                          className={cn('h-3.5 w-3.5 shrink-0', item.accentText)}
                          aria-hidden="true"
                        />
                        <span>Power, display, ports &amp; storage checked</span>
                      </div>

                      <div className="border-t border-white/[0.06] pt-4">
                        <Link
                          to={`${ROUTES.PRODUCTS}?condition=${item.param}`}
                          className={cn(
                            'group/link inline-flex items-center gap-2 font-sans text-[14.5px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#20c5e8]',
                            item.accentLink
                          )}
                        >
                          <span>Browse {meta.label} Hardware</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover/link:translate-x-1.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* FULL-WIDTH HORIZONTAL COMPATIBILITY & SUPPORT BANNER */}
        <Reveal delayMs={120}>
          <div className="relative mt-10 flex flex-col items-start justify-between gap-6 overflow-hidden rounded-[var(--radius-card)] border border-[#303744]/85 bg-[#0e1118]/85 px-6 py-7 sm:flex-row sm:items-center lg:mt-12 lg:px-8 lg:py-8">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(95deg, rgba(57, 132, 255, 0.085) 0%, rgba(32, 197, 232, 0.035) 45%, transparent 100%)',
              }}
            />

            <div className="relative z-10 flex items-start gap-4 sm:items-center">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#3984ff]/35 bg-[#141c2c] text-[#20c5e8] shadow-[0_0_20px_-6px_rgba(57,132,255,0.5)]">
                <Headphones strokeWidth={1.75} className="h-5.5 w-5.5" aria-hidden="true" />
              </div>

              <div>
                <h3 className="font-display text-[19px] font-bold leading-snug text-[#e8ecf4] sm:text-[21px]">
                  Need help checking RAM, SSD, or GPU compatibility?
                </h3>
                <p className="mt-1 max-w-2xl font-sans text-[14.5px] leading-relaxed text-[#b8c0cc] sm:text-[15px]">
                  Send us your system model or workload before ordering and our team will point
                  you to compatible stock.
                </p>
              </div>
            </div>

            <Link
              to={ROUTES.CONTACT}
              className="group relative z-10 inline-flex h-11 shrink-0 items-center gap-2 rounded-full border border-[#5b97ff]/55 bg-[linear-gradient(110deg,#2457D6,#3478F6)] px-6 font-sans text-[14.5px] font-bold text-white shadow-[0_10px_24px_-8px_rgba(52,120,246,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#20c5e8]/75 hover:brightness-110 hover:shadow-[0_12px_28px_-6px_rgba(32,197,232,0.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8]"
            >
              <span>Ask Our Team</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

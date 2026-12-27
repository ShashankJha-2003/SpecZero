import { useEffect, useState } from 'react';
import { PackageCheck, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';
import { useInView } from '@/hooks/useInView';
import { cn } from '@/utils/cn';

const STEPS = [
  {
    number: '01',
    icon: Search,
    title: 'Browse Stock',
    description:
      'Filter laptops, desktops, monitors, and components by specs, brand, and INR budget.',
  },
  {
    number: '02',
    icon: SlidersHorizontal,
    title: 'Check the Grade',
    description:
      'Compare Excellent, Good, and Fair condition notes and live unit availability.',
  },
  {
    number: '03',
    icon: ShoppingBag,
    title: 'Place Your Order',
    description:
      'Add what you need to your cart and check out with your delivery details.',
  },
  {
    number: '04',
    icon: PackageCheck,
    title: 'Packed & Shipped',
    description:
      'Your hardware is anti-static packed, dispatched, and tracked in your account.',
  },
];

export function HowItWorks() {
  const { ref: timelineRef, inView } = useInView({
    threshold: 0.2,
    rootMargin: '0px 0px -60px 0px',
    once: false,
  });

  const [revealedStep, setRevealedStep] = useState(-1);
  const [hoveredStep, setHoveredStep] = useState(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setRevealedStep(STEPS.length - 1);
      return undefined;
    }

    if (!inView) {
      setRevealedStep(-1);
      setHoveredStep(null);
      return undefined;
    }

    const timers = STEPS.map((_, idx) =>
      window.setTimeout(() => {
        setRevealedStep(idx);
      }, idx * 360)
    );

    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [inView]);

  const progressRatio =
    revealedStep < 0 ? 0 : Math.min(1, revealedStep / Math.max(1, STEPS.length - 1));

  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="band-steps overflow-x-clip border-b border-white/[0.06]"
    >
      <div className="container-ironspec py-22 lg:py-28">
        <Reveal>
          <SectionHeading
            titleId="how-it-works-heading"
            align="left"
            title="How It"
            highlight="Works"
            description="Four simple steps from finding the right machine to getting it on your desk."
          />
        </Reveal>

        <div ref={timelineRef} className="relative mt-14 lg:mt-16">
          {/* DESKTOP CONTINUOUS HORIZONTAL CONNECTING LINE (spans center of node 01 to center of node 04) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-[5.25rem] hidden h-[2px] bg-white/[0.1] lg:block xl:top-[6rem]"
          >
            <span
              className="block h-full w-full origin-left rounded-full bg-gradient-to-r from-[#2457d6] via-[#3984ff] to-[#20c5e8] shadow-[0_0_16px_rgba(57,132,255,0.65)] transition-transform duration-[1100ms] ease-[var(--ease-apple)]"
              style={{ transform: `scaleX(${inView ? Math.max(0.06, progressRatio) : 0})` }}
            />
          </div>

          {/* MOBILE / TABLET CONTINUOUS VERTICAL CONNECTING LINE */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-32 left-7 top-7 w-[2px] bg-white/[0.1] lg:hidden"
          >
            <span
              className="block h-full w-full origin-top rounded-full bg-gradient-to-b from-[#2457d6] via-[#3984ff] to-[#20c5e8] shadow-[0_0_14px_rgba(57,132,255,0.6)] transition-transform duration-[1100ms] ease-[var(--ease-apple)]"
              style={{ transform: `scaleY(${inView ? Math.max(0.08, progressRatio) : 0})` }}
            />
          </div>

          <ol className="relative grid grid-cols-1 gap-10 lg:grid-cols-4 lg:gap-8">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              const isReached = revealedStep >= index;
              const isCurrentPulse =
                hoveredStep !== null
                  ? hoveredStep === index
                  : revealedStep === index;

              return (
                <li
                  key={step.number}
                  onMouseEnter={() => setHoveredStep(index)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className="group relative flex items-start gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center"
                >
                  {/* DESKTOP LARGE STEP NUMBER ABOVE NODE */}
                  <span
                    className={cn(
                      'hidden font-display text-4xl font-extrabold leading-none tracking-tight tabular-nums transition-colors duration-500 lg:mb-5 lg:block xl:text-5xl',
                      isCurrentPulse
                        ? 'text-[#3984ff]'
                        : isReached
                          ? 'text-[#e8ecf4]/35'
                          : 'text-[#737d8d]/25'
                    )}
                  >
                    {step.number}
                  </span>

                  {/* FLOATING ICON NODE ON TIMELINE RAIL (ZERO RECTANGULAR CARD) */}
                  <div className="relative z-10 flex shrink-0 items-center justify-center">
                    {/* Soft Blue/Cyan Ambient Halo */}
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute -inset-3 rounded-full blur-xl transition-all duration-700 ease-[var(--ease-apple)]',
                        isCurrentPulse
                          ? 'scale-115 opacity-95'
                          : isReached
                            ? 'scale-100 opacity-50 group-hover:opacity-85'
                            : 'scale-75 opacity-0'
                      )}
                      style={{
                        background:
                          'radial-gradient(circle, rgba(57, 132, 255, 0.45) 0%, rgba(32, 197, 232, 0.2) 55%, transparent 78%)',
                      }}
                    />

                    <span
                      className={cn(
                        'relative inline-flex h-14 w-14 items-center justify-center rounded-full border bg-[#0c0e13] transition-all duration-500 ease-[var(--ease-apple)]',
                        isCurrentPulse
                          ? 'scale-105 border-[#3984ff] text-[#f5f6fa] shadow-[0_0_26px_-4px_rgba(57,132,255,0.75)]'
                          : isReached
                            ? 'border-[#3984ff]/50 text-[#20c5e8] shadow-[0_0_16px_-6px_rgba(32,197,232,0.45)] group-hover:scale-105 group-hover:border-[#3984ff] group-hover:text-white'
                            : 'border-white/15 text-[#737d8d]'
                      )}
                    >
                      <Icon strokeWidth={1.75} className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>

                  {/* STEP CONTENT UNDERNEATH (DESKTOP) / BESIDE NODE (MOBILE) */}
                  <div
                    className={cn(
                      'min-w-0 flex-1 pt-0.5 transition-all duration-700 ease-[var(--ease-apple)] lg:mt-7 lg:max-w-[260px] lg:pt-0',
                      isReached ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-40'
                    )}
                  >
                    {/* Mobile/Tablet inline step number */}
                    <span
                      className={cn(
                        'block font-mono text-xs font-bold tracking-[0.16em] uppercase transition-colors duration-400 lg:hidden',
                        isCurrentPulse ? 'text-[#20c5e8]' : 'text-[#737d8d]'
                      )}
                    >
                      Step {step.number}
                    </span>

                    <h3
                      className={cn(
                        'mt-1 font-display text-[21px] font-bold leading-snug transition-colors duration-300 lg:mt-0 xl:text-[22px]',
                        isCurrentPulse
                          ? 'text-[#f5f6fa]'
                          : 'text-[#e8ecf4] group-hover:text-[#f5f6fa]'
                      )}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[15.5px] leading-relaxed font-normal text-[#b8c0cc]">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

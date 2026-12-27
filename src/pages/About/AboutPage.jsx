import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Cpu,
  Layers,
  Recycle,
  ShieldCheck,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { CONDITION_CONFIG, PRODUCT_CONDITIONS } from '@/constants/conditions';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { Reveal } from '@/components/common/Reveal';
import {
  REVERSIBLE_GREY_STYLE,
  REVERSIBLE_WHITE_STYLE,
  useReversibleButtonPair,
} from '@/hooks/useReversibleButtonPair';
import { cn } from '@/utils/cn';

const INSPECTION_PILLARS = [
  {
    icon: ClipboardCheck,
    title: 'Hardware Bench Testing',
    description:
      'Every laptop, workstation desktop, monitor, GPU, RAM kit, and SSD is tested for power stability, display output, ports, thermals, and storage health before listing.',
  },
  {
    icon: Layers,
    title: 'Individual Condition Grading',
    description:
      'Second-hand gear varies from unit to unit. We document cosmetic wear honestly under Grade A (Excellent), Grade B (Good), or Grade C (Fair) instead of hiding defects.',
  },
  {
    icon: Cpu,
    title: 'Exact Model & Spec Clarity',
    description:
      'We publish real processor models, memory speeds, panel types, interface standards, and live per-unit availability so upgrades and office deployments fit the first time.',
  },
  {
    icon: Recycle,
    title: 'Practical Hardware Reuse',
    description:
      'Business-grade ThinkPads, Precision workstations, and IPS displays are built to last years. Keeping capable hardware in service saves money and reduces avoidable e-waste.',
  },
];

export function AboutPage() {
  const ctaPair = useReversibleButtonPair('about-cta', 'first');
  useEffect(() => {
    document.title = 'About Us | SpecZero';
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, []);

  return (
    <div className="overflow-x-clip pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-12">
        <Breadcrumbs
          items={[
            { label: 'Home', to: ROUTES.HOME },
            { label: 'About Us' },
          ]}
        />

        <Reveal>
          <header className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-7 sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(36,38,43,0.45),transparent_72%)]"
            />
            <div className="relative max-w-3xl">
              <h1 className="text-section-heading font-bold text-[#f5f6fa]">
                Honest Pre-Owned Hardware,{' '}
                <span className="text-gradient-sport">Tested Before You Buy.</span>
              </h1>
              <p className="text-body-lead mt-5 text-ink-secondary">
                SpecZero focuses on dependable pre-owned business laptops, desktop workstations,
                monitors, graphics cards, memory, storage, and everyday peripherals — listed with
                clear specifications, real INR pricing, and straightforward condition grades.
              </p>
              <div {...ctaPair.groupProps} className="mt-8 flex flex-wrap gap-4">
                <Link
                  to={ROUTES.PRODUCTS}
                  {...ctaPair.getInteractionProps('first')}
                  onClick={() => ctaPair.commitSelection('first')}
                  className={cn(
                    'inline-flex h-12 items-center gap-2 rounded-full px-7 font-sans text-base font-bold transition-all duration-200',
                    ctaPair.isPrimary('first') ? REVERSIBLE_WHITE_STYLE : REVERSIBLE_GREY_STYLE
                  )}
                >
                  <span>Browse Hardware</span>
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
                <Link
                  to={ROUTES.CONTACT}
                  {...ctaPair.getInteractionProps('second')}
                  onClick={() => ctaPair.commitSelection('second')}
                  className={cn(
                    'inline-flex h-12 items-center justify-center rounded-full px-6 font-sans text-base font-bold transition-all duration-200',
                    ctaPair.isPrimary('second') ? REVERSIBLE_WHITE_STYLE : REVERSIBLE_GREY_STYLE
                  )}
                >
                  Ask Our Team
                </Link>
              </div>
            </div>
          </header>
        </Reveal>

        <section aria-labelledby="about-standards-heading">
          <Reveal>
            <h2
              id="about-standards-heading"
              className="font-display text-3xl font-bold text-[#e8ecf4] sm:text-4xl"
            >
              How We Prepare Every Listing
            </h2>
          </Reveal>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {INSPECTION_PILLARS.map((item, idx) => {
              const IconComponent = item.icon;
              return (
                <Reveal key={item.title} variant="scale-in" delayMs={idx * 80} className="h-full">
                  <article className="glass-card glass-card-hover flex h-full flex-col rounded-[var(--radius-card)] p-7">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan">
                      <IconComponent className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-bold text-[#e8ecf4]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-base leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        <Reveal>
          <section
            aria-labelledby="about-grading-heading"
            className="glass-card rounded-[var(--radius-card-lg)] p-7 sm:p-10"
          >
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Physical Condition System</span>
            </div>
            <h2
              id="about-grading-heading"
              className="mt-2 font-display text-2xl font-bold text-[#e8ecf4] sm:text-3xl"
            >
              What Our Grades Mean
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                PRODUCT_CONDITIONS.EXCELLENT,
                PRODUCT_CONDITIONS.GOOD,
                PRODUCT_CONDITIONS.FAIR,
              ].map((gradeKey) => {
                const meta = CONDITION_CONFIG[gradeKey];
                return (
                  <div
                    key={gradeKey}
                    className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.03] p-5"
                  >
                    <ConditionBadge condition={gradeKey} size="md" showGradeCode />
                    <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary">
                      {meta.shortSummary}
                    </p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-status-success">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Functionally verified before listing</span>
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}

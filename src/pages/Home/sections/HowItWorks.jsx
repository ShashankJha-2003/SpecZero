import { PackageCheck, Search, ShoppingBag, SlidersHorizontal } from 'lucide-react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Reveal } from '@/components/common/Reveal';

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
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="band-steps overflow-x-clip border-b border-white/[0.05]"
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

        <div className="relative mt-14">
          <Reveal
            variant="apple-rail"
            className="pointer-events-none absolute left-14 right-14 top-15 hidden h-0.5 rounded-full bg-gradient-to-r from-brand-cobalt via-brand-cyan to-brand-violet-electric opacity-80 lg:block"
          >
            <span aria-hidden="true" className="block h-full w-full" />
          </Reveal>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-6 top-10 w-0.5 rounded-full bg-gradient-to-b from-brand-cobalt via-brand-cyan to-brand-violet-electric opacity-65 lg:hidden"
          />

          <ol className="relative grid grid-cols-1 gap-6 lg:grid-cols-4 lg:gap-7">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <li key={step.number} className="relative pl-16 lg:pl-0">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-6 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#3478ff] to-[#7846e8] font-mono text-sm font-bold text-white shadow-[0_0_20px_-4px_rgba(52,120,255,0.75)] ring-4 ring-[#0b1328] lg:hidden"
                  >
                    {step.number}
                  </span>

                  <Reveal variant="slide-right" delayMs={index * 115} className="h-full">
                    <div className="glass-card glass-card-hover group relative flex h-full flex-col rounded-[var(--radius-card)] p-7 sm:p-8">
                      <div className="flex items-center justify-between gap-3">
                        <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-[var(--radius-control)] bg-gradient-to-br from-[#3478ff] to-[#7846e8] text-white shadow-[0_0_24px_-4px_rgba(52,120,255,0.75)] ring-4 ring-[#0b1328] transition-transform duration-200 group-hover:scale-105">
                          <Icon className="h-6.5 w-6.5" aria-hidden="true" />
                        </span>
                        <span className="font-[var(--font-display)] text-4xl font-extrabold tracking-tight text-white/15 transition-colors duration-200 group-hover:text-brand-cyan/40 xl:text-5xl">
                          {step.number}
                        </span>
                      </div>

                      <h3 className="text-subheading mt-6 font-bold text-white">{step.title}</h3>
                      <p className="text-body-copy mt-2.5 font-normal text-ink-secondary">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

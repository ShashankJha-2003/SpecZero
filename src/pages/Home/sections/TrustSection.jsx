import { ClipboardCheck, Headphones, Layers, Wallet } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';

const TRUST_PILLARS = [
  {
    icon: ClipboardCheck,
    title: 'Tested Before Listing',
    description:
      'Power, display, ports, memory, and cooling are checked on each machine before it goes up.',
  },
  {
    icon: Layers,
    title: 'Honest Condition Grades',
    description:
      'Every item is marked Excellent, Good, or Fair so you know the exact physical wear upfront.',
  },
  {
    icon: Wallet,
    title: 'Straightforward INR Pricing',
    description:
      'Sensible pricing on business laptops, towers, monitors, GPUs, and memory upgrades.',
  },
  {
    icon: Headphones,
    title: 'Direct Hardware Support',
    description:
      'Reach out anytime for compatibility checks, RAM upgrade questions, or bulk office enquiries.',
  },
];

export function TrustSection() {
  return (
    <section
      aria-label="Store highlights"
      className="band-trust overflow-x-clip border-b border-white/[0.05]"
    >
      <div className="container-ironspec py-14 lg:py-20">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-7">
          {TRUST_PILLARS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="scale-in" delayMs={index * 95} className="h-full">
                <div className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-7 sm:p-8">
                  <span className="inline-flex h-13 w-13 shrink-0 items-center justify-center rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan transition-all duration-200 group-hover:scale-105 group-hover:bg-brand-cobalt group-hover:text-white group-hover:shadow-[var(--shadow-glow-blue)]">
                    <Icon className="h-6.5 w-6.5" aria-hidden="true" />
                  </span>

                  <h2 className="mt-5 font-[var(--font-display)] text-[22px] font-bold leading-snug text-white xl:text-[24px]">
                    {item.title}
                  </h2>
                  <p className="text-body-copy mt-2.5 font-normal text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

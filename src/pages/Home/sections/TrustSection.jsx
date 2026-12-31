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
      className="band-trust overflow-x-clip border-b border-white/[0.06]"
    >
      <div className="container-ironspec py-12 lg:py-16">
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4">
          {TRUST_PILLARS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="fade-up" delayMs={index * 85} className="h-full">
                <div className="group relative flex h-full flex-col py-6 sm:px-6 sm:py-7 xl:px-7 xl:py-3">
                  {/* Subtle vertical hairline separator between desktop columns */}
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-2 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/[0.11] to-transparent xl:block"
                    />
                  ) : null}

                  {/* Subtle vertical separator between tablet 2-column pairs */}
                  {index % 2 === 1 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-4 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/[0.1] to-transparent sm:block xl:hidden"
                    />
                  ) : null}

                  {/* Subtle horizontal divider between tablet top & bottom rows */}
                  {index >= 2 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 hidden h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:block xl:hidden"
                    />
                  ) : null}

                  {/* Floating Unboxed Lucide Icon with Restrained Blue/Cyan Illumination */}
                  <div className="relative inline-flex w-fit items-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-full opacity-55 blur-xl transition-all duration-500 ease-[var(--ease-apple)] group-hover:scale-120 group-hover:opacity-95"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(57, 132, 255, 0.3) 0%, rgba(32, 197, 232, 0.14) 52%, transparent 76%)',
                      }}
                    />
                    <Icon
                      strokeWidth={1.75}
                      className="relative z-10 h-6.5 w-6.5 text-[#20c5e8] drop-shadow-[0_0_10px_rgba(57,132,255,0.4)] transition-all duration-400 ease-[var(--ease-apple)] group-hover:-translate-y-0.5 group-hover:text-[#7dd3fc] group-hover:drop-shadow-[0_0_16px_rgba(32,197,232,0.65)]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Restrained Horizon Micro-Accent Expanding on Hover */}
                  <span
                    aria-hidden="true"
                    className="mt-4 block h-[2px] w-7 rounded-full bg-gradient-to-r from-[#3984ff]/75 to-[#20c5e8]/65 transition-all duration-400 ease-[var(--ease-apple)] group-hover:w-11 group-hover:from-[#3984ff] group-hover:to-[#20c5e8]"
                  />

                  <h2 className="mt-3.5 font-display text-[19px] font-bold leading-snug text-[#e8ecf4] transition-colors duration-300 group-hover:text-[#f5f6fa] xl:text-[20px]">
                    {item.title}
                  </h2>
                  <p className="mt-2 font-sans text-[14.5px] leading-relaxed font-normal text-[#929baa] transition-colors duration-300 group-hover:text-[#b8c0cc]">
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

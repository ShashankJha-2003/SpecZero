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
      <div className="container-ironspec py-14 lg:py-20">
        <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4">
          {TRUST_PILLARS.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} variant="fade-up" delayMs={index * 85} className="h-full">
                <div className="group relative flex h-full flex-col py-7 sm:px-7 sm:py-8 xl:px-8 xl:py-4">
                  {/* Subtle vertical hairline separator between desktop columns */}
                  {index > 0 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-3 left-0 hidden w-px bg-gradient-to-b from-transparent via-white/[0.11] to-transparent xl:block"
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
                      className="pointer-events-none absolute inset-x-7 top-0 hidden h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent sm:block xl:hidden"
                    />
                  ) : null}

                  {/* Floating Unboxed Lucide Icon with Restrained Blue/Cyan Illumination */}
                  <div className="relative inline-flex w-fit items-center">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-3 rounded-full opacity-65 blur-xl transition-all duration-500 ease-[var(--ease-apple)] group-hover:scale-125 group-hover:opacity-100"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(57, 132, 255, 0.34) 0%, rgba(32, 197, 232, 0.16) 52%, transparent 76%)',
                      }}
                    />
                    <Icon
                      strokeWidth={1.75}
                      className="relative z-10 h-7 w-7 text-[#20c5e8] drop-shadow-[0_0_12px_rgba(57,132,255,0.45)] transition-all duration-400 ease-[var(--ease-apple)] group-hover:-translate-y-1 group-hover:text-[#7dd3fc] group-hover:drop-shadow-[0_0_18px_rgba(32,197,232,0.7)]"
                      aria-hidden="true"
                    />
                  </div>

                  {/* Restrained Horizon Micro-Accent Expanding on Hover */}
                  <span
                    aria-hidden="true"
                    className="mt-5 block h-[2px] w-7 rounded-full bg-gradient-to-r from-[#3984ff]/75 to-[#20c5e8]/65 transition-all duration-400 ease-[var(--ease-apple)] group-hover:w-12 group-hover:from-[#3984ff] group-hover:to-[#20c5e8]"
                  />

                  <h2 className="mt-4 font-display text-[21px] font-bold leading-snug text-[#e8ecf4] transition-colors duration-300 group-hover:text-[#f5f6fa] xl:text-[22px]">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 font-sans text-[15.5px] leading-relaxed font-normal text-[#b8c0cc]">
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

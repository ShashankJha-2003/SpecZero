import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Headphones,
  Recycle,
  Wallet,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';

const VALUE_POINTS = [
  {
    index: '01',
    icon: Wallet,
    title: 'Better Value',
    description:
      'Pick up dependable ThinkPads, workstation towers, IPS monitors, and parts without paying brand-new retail prices.',
  },
  {
    index: '02',
    icon: CheckCircle2,
    title: 'Checked In-House',
    description:
      'We test power, display, ports, RAM, and storage on each unit before putting it up for sale.',
  },
  {
    index: '03',
    icon: FileSearch,
    title: 'Exact Specs Upfront',
    description:
      'Model numbers, real specs, stock count, and Grade A, B, or C physical condition are shown clearly on every listing.',
  },
  {
    index: '04',
    icon: Recycle,
    title: 'Less E-Waste',
    description:
      'Keeping capable business-grade computers in use extends hardware life and cuts down avoidable electronic waste.',
  },
  {
    index: '05',
    icon: Headphones,
    title: 'Support When You Need It',
    description:
      'Need help checking RAM compatibility, GPU power requirements, or choosing a laptop for your courses or office? Just ask.',
  },
];

export function WhyChooseUs() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="band-why-us relative overflow-x-clip border-b border-white/[0.06]"
    >
      <div className="container-ironspec relative py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start">
            <Reveal variant="slide-left">
              <SectionHeading
                titleId="why-choose-us-heading"
                title="Why Buy from"
                highlight="SpecZero"
                description="Buying pre-owned hardware shouldn't feel like a gamble. We list exact models, real specs, and honest condition grades."
              />

              {/* Refined Architectural Editorial CTA Panel */}
              <div className="mt-9 rounded-[var(--radius-card)] border border-[#303744]/80 bg-[#0e1118]/75 p-6 sm:p-7">
                <span
                  aria-hidden="true"
                  className="mb-4 block h-[2px] w-10 rounded-full bg-gradient-to-r from-[#3984ff] to-[#20c5e8]"
                />
                <h3 className="font-display text-[20px] font-bold leading-snug text-[#e8ecf4] xl:text-[21px]">
                  Not sure which spec fits?
                </h3>
                <p className="mt-2.5 max-w-md font-sans text-[15px] leading-relaxed font-normal text-[#b8c0cc]">
                  Tell us what software you use, what you are upgrading, or how many machines your
                  team needs and we will help you pick.
                </p>
                <div className="mt-6">
                  <Button
                    variant="primary"
                    size="md"
                    magnetic
                    rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
                    onClick={() => navigate(ROUTES.CONTACT)}
                    className="px-6"
                  >
                    Ask Our Team
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          {/* RIGHT EDITORIAL ROWS (ZERO RECTANGULAR CARDS) */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {VALUE_POINTS.map((point, idx) => {
                const Icon = point.icon;
                return (
                  <li key={point.index}>
                    <Reveal variant="fade-up" delayMs={idx * 75}>
                      <div className="group relative flex flex-col gap-3 py-6 transition-colors duration-300 sm:flex-row sm:items-start sm:gap-7 sm:py-7 lg:px-5">
                        {/* Subtle Hover Ambient Illumination Sweep */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 ease-[var(--ease-apple)] group-hover:opacity-100"
                          style={{
                            background:
                              'linear-gradient(90deg, rgba(57, 132, 255, 0.075) 0%, rgba(32, 197, 232, 0.035) 48%, transparent 100%)',
                          }}
                        />
                        {/* Razor-thin bottom blue/cyan highlight on hover */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gradient-to-r from-[#3984ff] via-[#20c5e8] to-transparent transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-x-100"
                        />

                        {/* Large Subtle Numerical Index */}
                        <span className="relative z-10 shrink-0 font-display text-2xl font-extrabold leading-none tracking-tight text-[#737d8d]/45 tabular-nums transition-colors duration-300 group-hover:text-[#3984ff] sm:w-14 sm:pt-1 sm:text-[32px]">
                          {point.index}
                        </span>

                        {/* Editorial Content Body */}
                        <div className="relative z-10 min-w-0 flex-1">
                          <div className="flex items-center gap-3">
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#303744]/85 bg-[#131720]/90 text-[#20c5e8] transition-all duration-300 group-hover:border-[#3984ff]/60 group-hover:bg-[#162238] group-hover:text-[#7dd3fc] group-hover:shadow-[0_0_14px_-4px_rgba(32,197,232,0.5)]">
                              <Icon strokeWidth={1.75} className="h-4 w-4" aria-hidden="true" />
                            </span>
                            <h3 className="font-display text-[20px] font-bold leading-snug text-[#e8ecf4] transition-all duration-300 ease-[var(--ease-apple)] group-hover:translate-x-0.5 group-hover:text-[#f5f6fa] sm:text-[22px]">
                              {point.title}
                            </h3>
                          </div>
                          <p className="mt-2.5 max-w-2xl font-sans text-[15px] leading-relaxed font-normal text-[#b8c0cc] sm:pl-11 sm:text-[15.5px]">
                            {point.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

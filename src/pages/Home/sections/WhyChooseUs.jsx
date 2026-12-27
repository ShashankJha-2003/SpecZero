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
    icon: Wallet,
    title: 'Better Value',
    description:
      'Pick up dependable ThinkPads, workstation towers, IPS monitors, and parts without paying brand-new retail prices.',
  },
  {
    icon: CheckCircle2,
    title: 'Checked In-House',
    description:
      'We test power, display, ports, RAM, and storage on each unit before putting it up for sale.',
  },
  {
    icon: FileSearch,
    title: 'Exact Specs Upfront',
    description:
      'Model numbers, real specs, stock count, and Grade A, B, or C physical condition are shown clearly on every listing.',
  },
  {
    icon: Recycle,
    title: 'Less E-Waste',
    description:
      'Keeping capable business-grade computers in use extends hardware life and cuts down avoidable electronic waste.',
  },
  {
    icon: Headphones,
    title: 'Support When You Need It',
    description:
      'Need help checking RAM compatibility, GPU power requirements, or choosing a laptop for your courses or office? Just ask.',
    wide: true,
  },
];

export function WhyChooseUs() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="band-why-us relative overflow-x-clip border-b border-brand-violet-border/25"
    >
      <div className="container-ironspec relative py-22 lg:py-30">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal variant="slide-left">
              <SectionHeading
                titleId="why-choose-us-heading"
                title="Why Buy from"
                highlight="SpecZero"
                description="Buying pre-owned hardware shouldn't feel like a gamble. We list exact models, real specs, and honest condition grades."
              />

              <div className="mt-9 rounded-[var(--radius-card-lg)] border border-brand-cobalt-border/55 bg-gradient-to-br from-[#1d3b9e]/60 via-[#2a1d6c]/70 to-[#0e1736]/90 p-7 sm:p-8 backdrop-blur-md">
                <h3 className="text-subheading font-bold text-white">
                  Not sure which spec fits?
                </h3>
                <p className="text-body-copy mt-3 font-normal text-slate-200">
                  Tell us what software you use, what you are upgrading, or how many machines your
                  team needs and we will help you pick.
                </p>
                <div className="mt-7">
                  <Button
                    variant="primary"
                    size="lg"
                    magnetic
                    rightIcon={<ArrowRight className="h-5 w-5" />}
                    onClick={() => navigate(ROUTES.CONTACT)}
                  >
                    Ask Our Team
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7 xl:gap-7">
            {VALUE_POINTS.map((point, index) => {
              const Icon = point.icon;
              return (
                <Reveal
                  key={point.title}
                  variant="slide-right"
                  delayMs={index * 90}
                  className={point.wide ? 'sm:col-span-2' : 'h-full'}
                >
                  <div className="glass-card glass-card-hover group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] p-7 sm:p-8">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-[var(--radius-control)] border border-brand-violet-border bg-brand-violet-soft text-violet-300 transition-all duration-200 group-hover:scale-105 group-hover:border-brand-cobalt group-hover:bg-brand-cobalt group-hover:text-white group-hover:shadow-[var(--shadow-glow-blue)]">
                      <Icon className="h-6.5 w-6.5" aria-hidden="true" />
                    </span>
                    <h3 className="text-subheading mt-5 font-bold text-white">{point.title}</h3>
                    <p className="text-body-copy mt-2.5 font-normal text-ink-secondary">
                      {point.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

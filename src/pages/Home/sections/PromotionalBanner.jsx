import { useNavigate } from 'react-router-dom';
import { ArrowRight, MessageSquare } from 'lucide-react';
import desktopTowerCutout from '@/assets/images/cutouts/desktop-tower-cutout.webp';
import keyboardCutout from '@/assets/images/cutouts/keyboard-cutout.webp';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { AppleParallax } from '@/components/common/AppleParallax';

export function PromotionalBanner() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="promo-banner-heading"
      className="band-promo-full relative overflow-hidden border-b border-sky-300/30 text-white"
    >
      <div
        aria-hidden="true"
        className="tech-grid-dark pointer-events-none absolute inset-0 opacity-35"
      />

      <div className="container-ironspec relative py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          <Reveal variant="slide-left" className="lg:col-span-6">
            <h2
              id="promo-banner-heading"
              className="text-section-heading font-bold text-white"
            >
              Upgrade Your Setup Without Paying New Prices.
            </h2>
            <p className="text-body-lead mt-5 max-w-2xl font-normal text-blue-100">
              Shop tested ThinkPads, OptiPlex desktops, IPS monitors, graphics cards, RAM, and
              NVMe drives ready to ship across India.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
              <Button
                variant="outline"
                size="lg"
                magnetic
                rightIcon={<ArrowRight className="h-5 w-5" />}
                onClick={() => navigate(ROUTES.PRODUCTS)}
                className="w-full border-white bg-white px-8 text-[17px] text-[#080d1b] shadow-xl hover:border-blue-100 hover:bg-blue-50 hover:text-[#080d1b] sm:w-auto"
              >
                Shop Collection
              </Button>
              <Button
                variant="outline"
                size="lg"
                magnetic
                leftIcon={<MessageSquare className="h-5 w-5" />}
                onClick={() => navigate(ROUTES.CONTACT)}
                className="w-full border-white/45 bg-black/20 px-7 text-[17px] text-white hover:border-white hover:bg-white/15 sm:w-auto"
              >
                Ask About Stock
              </Button>
            </div>
          </Reveal>

          {/* Unboxed Apple Scroll-Slide Workstation + Keyboard Composition */}
          <div className="relative flex min-h-[260px] items-center justify-center sm:min-h-[340px] lg:col-span-6 lg:min-h-[380px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full opacity-55 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(39,215,255,0.45) 0%, rgba(12,24,78,0.1) 70%)',
              }}
            />

            <Reveal variant="apple-showcase" className="relative z-10 w-[86%] max-w-[490px]">
              <AppleParallax shiftX={-34} shiftY={-26} scaleRange={0.05}>
                <img
                  src={desktopTowerCutout}
                  alt="ThinkStation desktop workstation internal layout"
                  width={710}
                  height={518}
                  loading="lazy"
                  decoding="async"
                  className="hardware-cutout-float mx-auto w-full select-none object-contain"
                />
              </AppleParallax>
            </Reveal>

            <Reveal
              variant="slide-right"
              delayMs={200}
              className="absolute -bottom-3 right-0 z-20 w-[60%] max-w-[330px] sm:right-2"
            >
              <AppleParallax shiftX={26} shiftY={22} rotateDeg={-3}>
                <img
                  src={keyboardCutout}
                  alt="Wireless mechanical keyboard"
                  width={731}
                  height={284}
                  loading="lazy"
                  decoding="async"
                  className="hardware-cutout-float w-full -rotate-[4deg] select-none object-contain"
                />
              </AppleParallax>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

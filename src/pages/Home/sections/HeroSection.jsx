import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import laptopCutout from '@/assets/images/cutouts/laptop-open-cutout.webp';
import ramCutout from '@/assets/images/cutouts/ram-ddr4-cutout.webp';
import ssdCutout from '@/assets/images/cutouts/ssd-nvme-cutout.webp';
import mouseCutout from '@/assets/images/cutouts/mouse-mx-cutout.webp';
import { ROUTES } from '@/constants/routes';
import { PRODUCT_CONDITIONS } from '@/constants/conditions';
import { Button } from '@/components/common/Button';
import { AppleParallax } from '@/components/common/AppleParallax';
import { ConditionBadge } from '@/components/product/ConditionBadge';

export function HeroSection() {
  const navigate = useNavigate();

  return (
    <section
      aria-labelledby="hero-heading"
      className="band-hero relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Dramatic Apple-Style Ambient Studio Spotlight */}
      <div
        aria-hidden="true"
        className="apple-spotlight-bloom pointer-events-none absolute right-[-6%] top-[6%] h-[42rem] w-[42rem] rounded-full opacity-60"
        style={{
          background:
            'radial-gradient(circle, rgba(52,120,255,0.32) 0%, rgba(120,70,232,0.22) 42%, transparent 70%)',
        }}
      />

      <div className="container-ironspec relative py-14 sm:py-20 lg:py-24 xl:py-28">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Left Editorial Column with Subtle Scroll Depth */}
          <div className="relative z-10 lg:col-span-5">
            <AppleParallax shiftY={22}>
              <h1
                id="hero-heading"
                className="text-hero-display font-bold uppercase text-white"
              >
                <span className="block overflow-hidden pb-1.5">
                  <span className="hero-line-1">POWER YOUR WORLD.</span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="hero-line-2 text-gradient-sport">SPEND SMARTER.</span>
                </span>
              </h1>

              <p className="hero-step-3 text-body-lead mt-6 max-w-[36rem] font-normal text-ink-secondary">
                Pre-owned laptops, desktops, monitors, and PC components — tested in-house,
                graded honestly, and priced for everyday work, study, and builds.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                <div className="hero-step-4 w-full sm:w-auto">
                  <Button
                    variant="primary"
                    size="lg"
                    magnetic
                    rightIcon={<ArrowRight className="h-5 w-5" />}
                    onClick={() => navigate(ROUTES.PRODUCTS)}
                    className="w-full px-8 text-[17px] sm:w-auto"
                  >
                    Explore Products
                  </Button>
                </div>
                <div className="hero-step-5 w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    magnetic
                    leftIcon={<Layers className="h-5 w-5" />}
                    onClick={() => navigate(ROUTES.CATEGORIES)}
                    className="w-full px-7 text-[17px] sm:w-auto"
                  >
                    Browse Categories
                  </Button>
                </div>
              </div>

              {/* Clean Inline Condition Grades Strip */}
              <div className="hero-step-6 mt-10 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
                <span className="text-sm font-medium text-ink-secondary">
                  Every unit is graded:
                </span>
                <ConditionBadge condition={PRODUCT_CONDITIONS.EXCELLENT} size="md" showGradeCode />
                <ConditionBadge condition={PRODUCT_CONDITIONS.GOOD} size="md" showGradeCode />
                <ConditionBadge condition={PRODUCT_CONDITIONS.FAIR} size="md" showGradeCode />
              </div>
            </AppleParallax>
          </div>

          {/* Right Unboxed Apple-Style Floating Hardware Composition (Zero Square Boxes) */}
          <div className="relative flex flex-col items-center lg:col-span-7">
            <div className="relative flex min-h-[410px] w-full items-center justify-center py-12 sm:min-h-[520px] sm:py-14 lg:min-h-[600px] xl:min-h-[640px]">
              {/* Soft Studio Floor Glow Reflection */}
              <div
                aria-hidden="true"
                className="apple-spotlight-bloom pointer-events-none absolute left-1/2 top-1/2 h-[340px] w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-80 blur-3xl sm:h-[440px]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(39,215,255,0.22) 0%, rgba(52,120,255,0.18) 38%, rgba(120,70,232,0.16) 65%, transparent 80%)',
                }}
              />

              {/* Floating Piece 1 (Top-Right): DDR4 Memory Module */}
              <AppleParallax
                shiftY={-64}
                shiftX={24}
                rotateDeg={-6}
                className="absolute right-[-1%] top-[-1%] z-20 w-[35%] max-w-[235px] sm:right-[-1%] sm:top-[-1%] lg:right-[-2%] lg:top-[-1%] lg:w-[32%] lg:max-w-[255px] xl:max-w-[275px]"
              >
                <Link
                  to={`${ROUTES.PRODUCTS}?category=ram-storage&subcategory=ram`}
                  className="apple-piece-in-1 group block focus:outline-none"
                  aria-label="Shop DDR4 and DDR5 RAM"
                >
                  <div className="animate-apple-float-alt relative -rotate-[8deg] transition-transform duration-500 ease-[var(--ease-apple)] group-hover:-rotate-[3deg] group-hover:scale-[1.08]">
                    <img
                      src={ramCutout}
                      alt="Corsair Dominator DDR4 memory module"
                      width={699}
                      height={294}
                      decoding="async"
                      className="hardware-cutout-float w-full select-none object-contain"
                    />
                    <span className="pointer-events-none mt-2 inline-flex items-center gap-1 rounded-full bg-[#070c1a]/78 px-3 py-1 font-mono text-[11px] font-bold text-brand-cyan opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <span>DDR4 &amp; DDR5 RAM</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </AppleParallax>

              {/* Centerpiece Open Hero Laptop — Massive Unboxed Floating Cutout with Visible Screen */}
              <AppleParallax
                shiftY={-28}
                scaleRange={0.07}
                className="relative z-10 w-[80%] max-w-[555px] sm:w-[74%] lg:w-[71%] lg:-translate-x-3 lg:max-w-[580px] xl:w-[73%] xl:max-w-[615px]"
              >
                <Link
                  to={`${ROUTES.PRODUCTS}?category=laptops`}
                  className="apple-hero-laptop-in group relative block focus:outline-none"
                  aria-label="Explore pre-owned laptops"
                >
                  <div className="animate-apple-float relative transition-transform duration-700 ease-[var(--ease-apple)] group-hover:scale-[1.035]">
                    <img
                      src={laptopCutout}
                      alt="Pre-owned open aluminum business laptop with glowing display"
                      width={808}
                      height={586}
                      fetchPriority="high"
                      decoding="async"
                      className="hardware-cutout-float mx-auto w-full select-none object-contain"
                    />
                    {/* Subtle Grounded Contact Shadow Ellipse */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mt-2.5 h-6 w-[74%] rounded-full bg-[#02040b]/85 blur-xl transition-transform duration-500 group-hover:scale-x-95"
                    />
                  </div>
                </Link>
              </AppleParallax>

              {/* Floating Piece 2 (Bottom-Left): NVMe Gen4 SSD */}
              <AppleParallax
                shiftY={36}
                shiftX={-24}
                rotateDeg={5}
                className="absolute bottom-[0%] left-[-2%] z-20 w-[38%] max-w-[245px] sm:bottom-[0%] sm:left-[-1%] lg:bottom-[0%] lg:left-[-2%] lg:w-[34%] lg:max-w-[265px] xl:max-w-[285px]"
              >
                <Link
                  to={`${ROUTES.PRODUCTS}?category=ram-storage&subcategory=ssd`}
                  className="apple-piece-in-2 group block focus:outline-none"
                  aria-label="Shop NVMe SSD storage"
                >
                  <div className="animate-apple-float relative rotate-[7deg] transition-transform duration-500 ease-[var(--ease-apple)] group-hover:rotate-[2deg] group-hover:scale-[1.08]">
                    <img
                      src={ssdCutout}
                      alt="PCIe Gen4 M.2 NVMe solid state drive"
                      width={757}
                      height={229}
                      decoding="async"
                      className="hardware-cutout-float w-full select-none object-contain"
                    />
                    <span className="pointer-events-none mt-1.5 inline-flex items-center gap-1 rounded-full bg-[#070c1a]/78 px-3 py-1 font-mono text-[11px] font-bold text-brand-cyan opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <span>NVMe SSDs</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </AppleParallax>

              {/* Floating Piece 3 (Bottom-Right): MX Master Ergonomic Mouse */}
              <AppleParallax
                shiftY={42}
                shiftX={24}
                rotateDeg={-6}
                className="absolute bottom-[2%] right-[-1%] z-20 hidden w-[20%] max-w-[138px] sm:block lg:bottom-[2%] lg:right-[-3%] lg:w-[18.5%] lg:max-w-[150px] xl:max-w-[162px]"
              >
                <Link
                  to={`${ROUTES.PRODUCTS}?category=keyboards-mouse`}
                  className="apple-piece-in-3 group block focus:outline-none"
                  aria-label="Shop keyboards and mice"
                >
                  <div className="animate-apple-float-alt relative -rotate-[14deg] transition-transform duration-500 ease-[var(--ease-apple)] group-hover:-rotate-[6deg] group-hover:scale-[1.08]">
                    <img
                      src={mouseCutout}
                      alt="Wireless ergonomic productivity mouse"
                      width={324}
                      height={408}
                      decoding="async"
                      className="hardware-cutout-float w-full select-none object-contain"
                    />
                    <span className="pointer-events-none mt-1 inline-flex items-center gap-1 rounded-full bg-[#070c1a]/78 px-2.5 py-1 font-mono text-[11px] font-bold text-brand-cyan opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                      <span>Peripherals</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </AppleParallax>
            </div>

            {/* Clean Unboxed Link Caption Below the Floating Stage */}
            <Link
              to={`${ROUTES.PRODUCTS}?category=laptops`}
              className="hero-step-6 group mt-2 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center"
            >
              <span className="font-[var(--font-display)] text-base font-bold text-white transition-colors group-hover:text-brand-cyan sm:text-lg">
                Business &amp; Workstation Laptops
              </span>
              <span className="font-mono text-sm font-bold text-brand-cyan tabular-nums">
                From ₹16,500
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-brand-cyan transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

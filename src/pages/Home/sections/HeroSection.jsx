import { useEffect, useRef } from 'react';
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
import { useReversibleButtonPair } from '@/hooks/useReversibleButtonPair';

export function HeroSection() {
  const navigate = useNavigate();
  const ctaPair = useReversibleButtonPair('hero-cta', 'first');
  const sectionRef = useRef(null);

  // Pause infinite Hero CSS float animations automatically while scrolled off-screen
  // (frees 4 GPU-filtered compositor layers for the 3D galleries below with zero visual change)
  useEffect(() => {
    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        node.dataset.offscreen = visible ? 'false' : 'true';
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="band-hero relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Subtle Monochrome Studio Spotlight */}
      <div
        aria-hidden="true"
        className="apple-spotlight-bloom pointer-events-none absolute right-[-6%] top-[6%] h-[42rem] w-[42rem] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(36,38,43,0.45) 0%, rgba(36,38,43,0.16) 44%, transparent 72%)',
        }}
      />

      <div className="container-ironspec relative py-10 sm:py-12 lg:py-11 xl:py-12 2xl:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6 xl:gap-8">
          {/* Left Editorial Column with Subtle Scroll Depth */}
          <div className="relative z-10 lg:col-span-5">
            <AppleParallax shiftY={22}>
              <h1
                id="hero-heading"
                className="text-hero-display font-extrabold uppercase text-[#f5f6fa]"
              >
                <span className="block overflow-hidden pb-1">
                  <span className="hero-line-1">POWER YOUR WORLD.</span>
                </span>
                <span className="block overflow-hidden pb-1.5">
                  <span className="hero-line-2 text-gradient-sport">SPEND SMARTER.</span>
                </span>
              </h1>

              <p className="hero-step-3 text-body-lead mt-4 max-w-[33rem] font-normal text-ink-secondary">
                Pre-owned laptops, desktops, monitors, and PC components — tested in-house,
                graded honestly, and priced for everyday work, study, and builds.
              </p>

              {/* Primary & Secondary CTAs (Reversible Contrast Pair) */}
              <div
                {...ctaPair.groupProps}
                className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:flex-nowrap"
              >
                <div className="hero-step-4 w-full sm:w-auto">
                  <Button
                    variant={ctaPair.getVariant('first', 'outline')}
                    size="md"
                    magnetic
                    rightIcon={<ArrowRight className="h-4.5 w-4.5" />}
                    {...ctaPair.getInteractionProps('first')}
                    onClick={() => {
                      ctaPair.commitSelection('first');
                      navigate(ROUTES.PRODUCTS);
                    }}
                    className="h-12 w-full whitespace-nowrap px-6 text-[15px] sm:w-auto xl:px-7 xl:text-[15.5px]"
                  >
                    Explore Products
                  </Button>
                </div>
                <div className="hero-step-5 w-full sm:w-auto">
                  <Button
                    variant={ctaPair.getVariant('second', 'outline')}
                    size="md"
                    magnetic
                    leftIcon={<Layers className="h-4.5 w-4.5" />}
                    {...ctaPair.getInteractionProps('second')}
                    onClick={() => {
                      ctaPair.commitSelection('second');
                      navigate(ROUTES.CATEGORIES);
                    }}
                    className="h-12 w-full whitespace-nowrap px-5.5 text-[15px] sm:w-auto xl:px-6 xl:text-[15.5px]"
                  >
                    Browse Categories
                  </Button>
                </div>
              </div>

              {/* Clean Inline Condition Grades Strip */}
              <div className="hero-step-6 mt-7 flex flex-wrap items-center gap-2 border-t border-white/10 pt-5">
                <span className="text-xs font-medium text-[#929baa] sm:text-[13px]">
                  Every unit is graded:
                </span>
                <ConditionBadge condition={PRODUCT_CONDITIONS.EXCELLENT} size="sm" showGradeCode />
                <ConditionBadge condition={PRODUCT_CONDITIONS.GOOD} size="sm" showGradeCode />
                <ConditionBadge condition={PRODUCT_CONDITIONS.FAIR} size="sm" showGradeCode />
              </div>
            </AppleParallax>
          </div>

          {/* Right Unboxed Apple-Style Floating Hardware Composition (Zero Square Boxes) */}
          <div className="relative flex flex-col items-center lg:col-span-7">
            <div className="relative flex min-h-[340px] w-full items-center justify-center py-6 sm:min-h-[400px] sm:py-8 lg:min-h-[420px] xl:min-h-[455px] 2xl:min-h-[510px]">
              {/* Soft Studio Floor Glow Reflection */}
              <div
                aria-hidden="true"
                className="apple-spotlight-bloom pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-3xl sm:h-[340px]"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(36,38,43,0.5) 0%, rgba(36,38,43,0.2) 48%, transparent 78%)',
                }}
              />

              {/* Floating Piece 1 (Top-Right): DDR4 Memory Module */}
              <AppleParallax
                shiftY={-64}
                shiftX={24}
                rotateDeg={-6}
                className="absolute right-[0%] top-[0%] z-20 w-[33%] max-w-[185px] sm:right-[1%] sm:top-[0%] lg:right-[0%] lg:top-[1%] lg:w-[29%] lg:max-w-[205px] xl:max-w-[225px] 2xl:max-w-[240px]"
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

              {/* Centerpiece Open Hero Laptop — Balanced Unboxed Floating Cutout with Visible Screen */}
              <AppleParallax
                shiftY={-28}
                scaleRange={0.07}
                className="relative z-10 w-[78%] max-w-[430px] sm:w-[70%] lg:w-[68%] lg:-translate-x-2 lg:max-w-[465px] xl:w-[69%] xl:max-w-[500px] 2xl:max-w-[535px]"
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
                className="absolute bottom-[1%] left-[0%] z-20 w-[35%] max-w-[195px] sm:bottom-[1%] sm:left-[1%] lg:bottom-[2%] lg:left-[0%] lg:w-[31%] lg:max-w-[215px] xl:max-w-[235px] 2xl:max-w-[250px]"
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
                className="absolute bottom-[2%] right-[1%] z-20 hidden w-[18%] max-w-[112px] sm:block lg:bottom-[3%] lg:right-[0%] lg:w-[16.5%] lg:max-w-[122px] xl:max-w-[132px] 2xl:max-w-[142px]"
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
              className="hero-step-6 group mt-1 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center"
            >
              <span className="font-display text-sm font-bold text-[#f5f6fa] transition-colors group-hover:text-[#3984ff] sm:text-base">
                Business &amp; Workstation Laptops
              </span>
              <span className="font-mono text-xs font-bold text-[#20c5e8] tabular-nums sm:text-sm">
                From ₹16,500
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[#20c5e8] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

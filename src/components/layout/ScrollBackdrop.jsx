import { useEffect, useRef } from 'react';

/**
 * Scroll-driven GPU-composited monochrome industrial dark background:
 *  - Carbon Black (#08090B / rgb(8, 9, 11))  — ~60% dominant base
 *  - Dark Grey    (#24262B / rgb(36, 38, 43)) — ~40% subtle depth & dimensionality
 *
 * Driven solely by GPU `opacity` and `transform: translate3d(...)` inside rAF
 * for smooth 60/120fps scroll performance with zero coloured glows or repaints.
 */
const GRADIENT_STOPS = [
  { at: 0.0, linearOp: 0.08, radialOp: 0.18, rX: 18, rY: -14 },
  { at: 0.22, linearOp: 0.36, radialOp: 0.38, rX: 6, rY: -6 },
  { at: 0.46, linearOp: 0.66, radialOp: 0.56, rX: -14, rY: 2 },
  { at: 0.7, linearOp: 0.62, radialOp: 0.52, rX: 12, rY: 6 },
  { at: 0.88, linearOp: 0.4, radialOp: 0.34, rX: -6, rY: 10 },
  { at: 1.0, linearOp: 0.24, radialOp: 0.22, rX: 0, rY: 12 },
];

function lerp(start, end, t) {
  return start + (end - start) * t;
}

function sampleStops(progress) {
  const clamped = Math.min(1, Math.max(0, progress));
  let lower = GRADIENT_STOPS[0];
  let upper = GRADIENT_STOPS[GRADIENT_STOPS.length - 1];

  for (let i = 0; i < GRADIENT_STOPS.length - 1; i += 1) {
    if (clamped >= GRADIENT_STOPS[i].at && clamped <= GRADIENT_STOPS[i + 1].at) {
      lower = GRADIENT_STOPS[i];
      upper = GRADIENT_STOPS[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, upper.at - lower.at);
  const t = (clamped - lower.at) / span;

  return {
    linearOp: lerp(lower.linearOp, upper.linearOp, t),
    radialOp: lerp(lower.radialOp, upper.radialOp, t),
    rX: lerp(lower.rX, upper.rX, t),
    rY: lerp(lower.rY, upper.rY, t),
  };
}

export function ScrollBackdrop() {
  const linearRef = useRef(null);
  const radialRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const linearEl = linearRef.current;
    const radialEl = radialRef.current;
    const gridEl = gridRef.current;
    if (!linearEl || !radialEl || !gridEl) return undefined;

    let rafId = null;
    let lastProgress = -1;
    let cachedMaxScroll = 1;
    let cachedEnableParallax = false;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const refreshBounds = () => {
      cachedMaxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      cachedEnableParallax = !reducedMotion && window.innerWidth >= 1024;
    };

    const applyProgress = (progress) => {
      const s = sampleStops(progress);

      linearEl.style.opacity = s.linearOp.toFixed(3);
      radialEl.style.opacity = s.radialOp.toFixed(3);
      radialEl.style.transform = reducedMotion
        ? 'translate3d(18vw, -14vh, 0)'
        : `translate3d(${s.rX.toFixed(2)}vw, ${s.rY.toFixed(2)}vh, 0)`;

      const parallaxOffset = cachedEnableParallax ? -progress * 40 : 0;
      gridEl.style.transform = `translate3d(0, ${parallaxOffset.toFixed(1)}px, 0)`;
    };

    const update = () => {
      rafId = null;
      const progress = reducedMotion
        ? 0
        : Math.min(1, Math.max(0, window.scrollY / cachedMaxScroll));
      if (Math.abs(progress - lastProgress) < 0.0008) return;
      lastProgress = progress;
      applyProgress(progress);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    const handleResize = () => {
      refreshBounds();
      lastProgress = -1;
      scheduleUpdate();
    };

    refreshBounds();
    scheduleUpdate();
    if (reducedMotion) return undefined;

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(document.documentElement);

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', handleResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="scroll-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Layer 1: Dark Grey (#24262B) Layered Linear Depth — GPU opacity */}
      <div
        ref={linearRef}
        className="scroll-backdrop-grey-linear absolute inset-0"
        style={{ opacity: 0.08 }}
      />

      {/* Layer 2: Dark Grey (#24262B) Understated Radial Dimensionality — GPU transform + opacity */}
      <div
        ref={radialRef}
        className="scroll-backdrop-grey-radial absolute left-1/2 top-1/2 -ml-[42vmax] -mt-[42vmax] h-[84vmax] w-[84vmax] rounded-full"
        style={{ opacity: 0.18, transform: 'translate3d(18vw, -14vh, 0)' }}
      />

      {/* Layer 3: Minimal Industrial Hairline Grid — GPU translate3d */}
      <div
        ref={gridRef}
        className="tech-grid-dark parallax-grid-layer absolute -inset-y-16 inset-x-0 opacity-45"
      />
    </div>
  );
}

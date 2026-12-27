import { useEffect, useRef } from 'react';

const GRADIENT_STOPS = [
  {
    at: 0.0, // Hero: Deep Navy + Electric Blue + Violet
    top: [8, 13, 27],
    bottom: [16, 26, 53],
    orbA: [52, 120, 255, 0.34],
    orbB: [120, 70, 232, 0.3],
    orbC: [39, 215, 255, 0.14],
    aPos: [78, 16],
    bPos: [16, 74],
  },
  {
    at: 0.18, // Trust: Midnight Blue + Soft Violet
    top: [11, 19, 43],
    bottom: [24, 24, 66],
    orbA: [65, 92, 232, 0.28],
    orbB: [108, 60, 214, 0.3],
    orbC: [39, 215, 255, 0.09],
    aPos: [64, 24],
    bPos: [26, 68],
  },
  {
    at: 0.36, // Categories: Dark Indigo + Navy
    top: [10, 17, 42],
    bottom: [21, 30, 74],
    orbA: [33, 70, 199, 0.32],
    orbB: [92, 54, 198, 0.28],
    orbC: [52, 120, 255, 0.13],
    aPos: [22, 28],
    bPos: [82, 70],
  },
  {
    at: 0.52, // Featured Products: Deeper Navy-Violet + Blue Glow
    top: [8, 14, 34],
    bottom: [20, 22, 58],
    orbA: [52, 120, 255, 0.3],
    orbB: [98, 48, 198, 0.3],
    orbC: [39, 215, 255, 0.1],
    aPos: [82, 34],
    bPos: [18, 66],
  },
  {
    at: 0.68, // Why Choose Us: Rich Deep Violet + Midnight Blue
    top: [18, 14, 48],
    bottom: [30, 19, 76],
    orbA: [120, 70, 232, 0.38],
    orbB: [84, 38, 168, 0.34],
    orbC: [52, 120, 255, 0.16],
    aPos: [74, 22],
    bPos: [22, 78],
  },
  {
    at: 0.82, // Promo & Recently Added: Electric Blue + Violet
    top: [10, 20, 48],
    bottom: [22, 26, 68],
    orbA: [52, 120, 255, 0.36],
    orbB: [120, 70, 232, 0.32],
    orbC: [39, 215, 255, 0.15],
    aPos: [26, 26],
    bPos: [80, 72],
  },
  {
    at: 1.0, // Testimonials -> Footer: Almost-Black Midnight Navy
    top: [6, 10, 22],
    bottom: [11, 16, 34],
    orbA: [33, 70, 199, 0.2],
    orbB: [84, 38, 168, 0.22],
    orbC: [39, 215, 255, 0.06],
    aPos: [50, 18],
    bPos: [50, 86],
  },
];

function lerp(start, end, t) {
  return start + (end - start) * t;
}

function lerpRgb(a, b, t) {
  return `rgb(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))})`;
}

function lerpRgba(a, b, t) {
  return `rgba(${Math.round(lerp(a[0], b[0], t))}, ${Math.round(lerp(a[1], b[1], t))}, ${Math.round(lerp(a[2], b[2], t))}, ${lerp(a[3], b[3], t).toFixed(3)})`;
}

function applyScrollAtmosphere(node, progress, enableParallax) {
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

  node.style.setProperty('--bg-top', lerpRgb(lower.top, upper.top, t));
  node.style.setProperty('--bg-bottom', lerpRgb(lower.bottom, upper.bottom, t));
  node.style.setProperty('--orb-a', lerpRgba(lower.orbA, upper.orbA, t));
  node.style.setProperty('--orb-b', lerpRgba(lower.orbB, upper.orbB, t));
  node.style.setProperty('--orb-c', lerpRgba(lower.orbC, upper.orbC, t));
  node.style.setProperty('--orb-a-x', `${lerp(lower.aPos[0], upper.aPos[0], t).toFixed(1)}%`);
  node.style.setProperty('--orb-a-y', `${lerp(lower.aPos[1], upper.aPos[1], t).toFixed(1)}%`);
  node.style.setProperty('--orb-b-x', `${lerp(lower.bPos[0], upper.bPos[0], t).toFixed(1)}%`);
  node.style.setProperty('--orb-b-y', `${lerp(lower.bPos[1], upper.bPos[1], t).toFixed(1)}%`);

  if (enableParallax) {
    const parallaxOffset = -clamped * 56;
    node.style.setProperty('--parallax-y', `${parallaxOffset.toFixed(1)}px`);
  } else {
    node.style.setProperty('--parallax-y', '0px');
  }
}

export function ScrollBackdrop() {
  const backdropRef = useRef(null);

  useEffect(() => {
    const node = backdropRef.current;
    if (!node) return undefined;

    let rafId = null;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    const update = () => {
      rafId = null;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = window.scrollY / maxScroll;
      const enableParallax = !reducedMotion && window.innerWidth >= 1024;
      applyScrollAtmosphere(node, progress, enableParallax);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="scroll-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle Parallax Technical Grid Layer (GPU translate3d) */}
      <div className="tech-grid-dark parallax-grid-layer absolute -inset-y-16 inset-x-0 opacity-60" />

      {/* Lightweight GPU-Composited Ambient Light Wash */}
      <div
        className="animate-ambient-drift absolute -right-[15%] -top-[18%] h-[60vh] w-[60vw] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(52, 120, 255, 0.26) 0%, rgba(120, 70, 232, 0.13) 45%, transparent 72%)',
        }}
      />
      <div
        className="animate-ambient-drift absolute -bottom-[20%] -left-[12%] h-[56vh] w-[56vw] rounded-full opacity-50"
        style={{
          animationDelay: '-7.5s',
          background:
            'radial-gradient(circle, rgba(120, 70, 232, 0.25) 0%, rgba(39, 215, 255, 0.08) 48%, transparent 74%)',
        }}
      />
    </div>
  );
}

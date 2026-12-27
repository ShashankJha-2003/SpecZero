import { useEffect, useRef, useState } from 'react';

// Shared single passive scroll coordinator (1 listener for the entire app, rAF-throttled)
// Ensures reversible elements always reset cleanly even on rapid wheel flings or
// instant scroll-to-top jumps that move elements directly from above -> below the viewport.
const scrollSubscribers = new Set();
let scrollRafId = 0;

function runScrollChecks() {
  scrollRafId = 0;
  scrollSubscribers.forEach((fn) => fn());
}

function handleGlobalScroll() {
  if (scrollRafId) return;
  scrollRafId = window.requestAnimationFrame(runScrollChecks);
}

function subscribeScroll(fn) {
  if (typeof window === 'undefined') return () => {};
  if (scrollSubscribers.size === 0) {
    window.addEventListener('scroll', handleGlobalScroll, { passive: true });
  }
  scrollSubscribers.add(fn);
  return () => {
    scrollSubscribers.delete(fn);
    if (scrollSubscribers.size === 0) {
      window.removeEventListener('scroll', handleGlobalScroll);
      if (scrollRafId) {
        window.cancelAnimationFrame(scrollRafId);
        scrollRafId = 0;
      }
    }
  };
}

/**
 * Lightweight Intersection Observer + shared rAF scroll hook for reversible scroll-reveal animations.
 * - Reveals cleanly as elements enter the viewport while scrolling down.
 * - Smoothly reverses back to hidden when scrolling back up so the element drops below
 *   the lower reveal threshold (with hysteresis to prevent edge flicker), ready to
 *   reveal again on the next downward scroll.
 * - Never leaves elements scrolled past above the viewport hidden.
 * - Respects prefers-reduced-motion.
 */
export function useInView({
  threshold = 0.12,
  rootMargin = '0px 0px -50px 0px',
  once = false,
} = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);

    if (prefersReduced) {
      setInView(true);
      return undefined;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    let currentVisible = false;
    const setVisible = (next) => {
      if (currentVisible === next) return;
      currentVisible = next;
      setInView(next);
    };

    const syncFromRect = () => {
      const r = node.getBoundingClientRect();
      if (r.height <= 0) return;
      const vh = window.innerHeight || 0;
      if (r.bottom <= 0) {
        // Already scrolled past above viewport — stay visible
        setVisible(true);
      } else if (!currentVisible && r.top < vh - 55 && r.bottom > 20) {
        setVisible(true);
      } else if (!once && currentVisible && r.top >= vh - 20) {
        // Scrolled back up so element moved below the lower reveal line — reverse cleanly
        setVisible(false);
      }
    };

    // Initial check (immediately reveals elements above the fold or already passed)
    syncFromRect();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const r = entry.boundingClientRect;
          if (entry.isIntersecting || (r.height > 0 && r.bottom <= 0)) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once && r.height > 0 && r.top > 0) {
            setVisible(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    const unsubscribeScroll = once ? () => {} : subscribeScroll(syncFromRect);

    return () => {
      observer.disconnect();
      unsubscribeScroll();
    };
  }, [threshold, rootMargin, once]);

  return { ref, inView };
}

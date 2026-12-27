import { useEffect, useRef, useState } from 'react';

/**
 * Lightweight Intersection Observer hook for scroll-reveal animations.
 * Restores the original viewport trigger (threshold: 0.12, rootMargin: -40px)
 * so reveals play visibly as content enters the viewport, while immediately
 * revealing elements already scrolled past above the fold.
 */
export function useInView({ threshold = 0.12, rootMargin = '0px 0px -40px 0px', once = true } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (inView && once) return undefined;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    // Never leave elements already scrolled past above the viewport hidden
    const rect = node.getBoundingClientRect();
    if (rect.bottom < 0) {
      setInView(true);
      if (once) return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once, inView]);

  return { ref, inView };
}

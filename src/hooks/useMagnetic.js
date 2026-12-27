import { useEffect, useRef } from 'react';

function supportsFinePointerMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return fineHover && !reducedMotion;
}

/**
 * Restrained desktop-only magnetic CTA interaction using rAF (zero React re-renders).
 * Shifts button gently toward pointer and never interferes with clicks or keyboard focus.
 */
export function useMagnetic({ enabled = false, maxX = 7, maxY = 5 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !enabled || !supportsFinePointerMotion()) return undefined;

    let rafId = null;
    let latest = null;

    const apply = () => {
      rafId = null;
      if (!latest || !ref.current) return;
      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const relX = (latest.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const relY = (latest.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);

      const tx = Math.max(-maxX, Math.min(maxX, relX * maxX));
      const ty = Math.max(-maxY, Math.min(maxY, relY * maxY));

      node.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      node.style.setProperty('--mag-icon-x', `${(tx * 0.45).toFixed(2)}px`);
    };

    const handleMove = (event) => {
      if (event.pointerType === 'touch') return;
      latest = event;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(apply);
      }
    };

    const handleLeave = () => {
      latest = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      node.style.transform = '';
      node.style.setProperty('--mag-icon-x', '0px');
    };

    node.addEventListener('pointermove', handleMove, { passive: true });
    node.addEventListener('pointerleave', handleLeave, { passive: true });

    return () => {
      node.removeEventListener('pointermove', handleMove);
      node.removeEventListener('pointerleave', handleLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      node.style.transform = '';
    };
  }, [enabled, maxX, maxY]);

  return ref;
}

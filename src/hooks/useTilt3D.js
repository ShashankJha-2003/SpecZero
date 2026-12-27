import { useEffect, useRef } from 'react';

function supportsFinePointerMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const fineHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return fineHover && !reducedMotion;
}

/**
 * Subtle desktop-only 3D card tilt hook using direct DOM transforms inside rAF.
 * Zero React re-renders on pointermove; automatically disabled on touch devices.
 */
export function useTilt3D({ maxTilt = 4.2, liftPx = 6, disabled = false } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || disabled || !supportsFinePointerMotion()) return undefined;

    let rafId = null;
    let latestEvent = null;

    const applyTransform = () => {
      rafId = null;
      if (!latestEvent || !ref.current) return;

      const rect = node.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const xRatio = (latestEvent.clientX - rect.left) / rect.width;
      const yRatio = (latestEvent.clientY - rect.top) / rect.height;

      const rotateY = (xRatio - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - yRatio) * (maxTilt * 2);

      node.style.transform = `perspective(960px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -${liftPx}px, 0)`;
      node.style.setProperty('--tilt-glow-x', `${(xRatio * 100).toFixed(1)}%`);
      node.style.setProperty('--tilt-glow-y', `${(yRatio * 100).toFixed(1)}%`);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === 'touch') return;
      latestEvent = event;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyTransform);
      }
    };

    const handlePointerLeave = () => {
      latestEvent = null;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      node.style.transform = '';
      node.style.removeProperty('--tilt-glow-x');
      node.style.removeProperty('--tilt-glow-y');
    };

    node.addEventListener('pointermove', handlePointerMove, { passive: true });
    node.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    return () => {
      node.removeEventListener('pointermove', handlePointerMove);
      node.removeEventListener('pointerleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      node.style.transform = '';
    };
  }, [maxTilt, liftPx, disabled]);

  return ref;
}

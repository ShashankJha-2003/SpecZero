import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, select, label[for], [data-cursor-interactive="true"]';
const TEXT_INPUT_SELECTOR = 'input[type="text"], input[type="email"], input[type="password"], input[type="search"], textarea';

/**
 * Subtle desktop-only glowing cyan/violet ambient cursor indicator.
 * - Preserves the native cursor at all times for full usability & accessibility.
 * - Automatically disabled on touch / mobile devices and when prefers-reduced-motion is set.
 * - Zero React state updates on pointermove (uses requestAnimationFrame lerp directly on DOM refs).
 */
export function CustomCursor() {
  const haloRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    const halo = haloRef.current;
    const ring = ringRef.current;
    if (!halo || !ring) return undefined;

    let visible = false;
    let rafId = null;
    let targetX = -100;
    let targetY = -100;
    let haloX = -100;
    let haloY = -100;
    let ringX = -100;
    let ringY = -100;

    const animate = () => {
      haloX += (targetX - haloX) * 0.14;
      haloY += (targetY - haloY) * 0.14;
      ringX += (targetX - ringX) * 0.28;
      ringY += (targetY - ringY) * 0.28;

      halo.style.transform = `translate3d(${haloX.toFixed(1)}px, ${haloY.toFixed(1)}px, 0)`;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      const settled =
        Math.abs(targetX - haloX) < 0.2 &&
        Math.abs(targetY - haloY) < 0.2 &&
        Math.abs(targetX - ringX) < 0.2 &&
        Math.abs(targetY - ringY) < 0.2;

      if (!settled && visible) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    };

    const startLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    let lastTargetEl = null;
    let lastInteractive = false;
    let lastTextInput = false;

    const handleMove = (event) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;

      if (!visible) {
        visible = true;
        haloX = targetX;
        haloY = targetY;
        ringX = targetX;
        ringY = targetY;
        halo.style.opacity = lastTextInput ? '0.25' : '1';
        ring.style.opacity = lastTextInput ? '0.2' : '1';
      }

      const targetEl = event.target instanceof Element ? event.target : null;
      if (targetEl !== lastTargetEl) {
        lastTargetEl = targetEl;
        const isTextInput = Boolean(targetEl?.closest(TEXT_INPUT_SELECTOR));
        const isInteractive = !isTextInput && Boolean(targetEl?.closest(INTERACTIVE_SELECTOR));

        if (isInteractive !== lastInteractive) {
          lastInteractive = isInteractive;
          halo.classList.toggle('is-interactive', isInteractive);
          ring.classList.toggle('is-interactive', isInteractive);
        }
        if (isTextInput !== lastTextInput) {
          lastTextInput = isTextInput;
          halo.style.opacity = isTextInput ? '0.25' : '1';
          ring.style.opacity = isTextInput ? '0.2' : '1';
        }
      }

      startLoop();
    };

    const handleLeaveWindow = () => {
      visible = false;
      halo.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeaveWindow, { passive: true });
    window.addEventListener('blur', handleLeaveWindow, { passive: true });

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeaveWindow);
      window.removeEventListener('blur', handleLeaveWindow);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <>
      <div ref={haloRef} aria-hidden="true" className="custom-cursor-halo" />
      <div ref={ringRef} aria-hidden="true" className="custom-cursor-ring" />
    </>
  );
}

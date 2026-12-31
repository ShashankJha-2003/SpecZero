import { useEffect, useRef } from 'react';

const subscribedNodes = new Set();
const lastNodeValues = new WeakMap();
let listenerAttached = false;
let rafId = null;

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function updateAllNodes() {
  rafId = null;
  const vh = window.innerHeight || 900;
  const measurements = [];

  // Phase 1: Batch all layout reads together (zero forced synchronous reflows)
  subscribedNodes.forEach((node) => {
    if (!node.isConnected) {
      subscribedNodes.delete(node);
      return;
    }
    const rect = node.getBoundingClientRect();
    const centerY = rect.top + rect.height * 0.5;
    const rawProgress = (vh * 0.5 - centerY) / (vh * 0.5 + rect.height * 0.5);
    const p = clamp(rawProgress, -1, 1);
    const enter = clamp((vh - rect.top) / (vh * 0.72), 0, 1);
    const pStr = p.toFixed(4);
    const enterStr = enter.toFixed(4);
    const prev = lastNodeValues.get(node);
    // Skip style writes for clamped off-screen elements whose values have not changed
    if (prev && prev.p === pStr && prev.enter === enterStr) return;
    lastNodeValues.set(node, { p: pStr, enter: enterStr });
    measurements.push([node, pStr, enterStr]);
  });

  // Phase 2: Batch all style writes together
  for (let i = 0; i < measurements.length; i += 1) {
    const [node, pStr, enterStr] = measurements[i];
    node.style.setProperty('--scroll-p', pStr);
    node.style.setProperty('--scroll-enter', enterStr);
  }
}

function scheduleUpdate() {
  if (rafId !== null) return;
  rafId = window.requestAnimationFrame(updateAllNodes);
}

function attachGlobalListeners() {
  if (listenerAttached || typeof window === 'undefined') return;
  listenerAttached = true;
  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate, { passive: true });
  window.addEventListener('load', scheduleUpdate, { passive: true });
  document.fonts?.addEventListener?.('loadingdone', scheduleUpdate);
}

function detachIfEmpty() {
  if (subscribedNodes.size > 0 || !listenerAttached || typeof window === 'undefined') return;
  listenerAttached = false;
  window.removeEventListener('scroll', scheduleUpdate);
  window.removeEventListener('resize', scheduleUpdate);
  window.removeEventListener('load', scheduleUpdate);
  document.fonts?.removeEventListener?.('loadingdone', scheduleUpdate);
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
}

/**
 * Shared zero-re-render Apple-style scroll progress engine.
 * Writes `--scroll-p` (-1..1) and `--scroll-enter` (0..1) directly to DOM CSS variables
 * inside a single batched rAF loop, respecting prefers-reduced-motion.
 */
export function useScrollProgress({ disabled = false } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

    if (disabled || prefersReduced) {
      node.style.setProperty('--scroll-p', '0');
      node.style.setProperty('--scroll-enter', '1');
      return undefined;
    }

    subscribedNodes.add(node);
    attachGlobalListeners();
    scheduleUpdate();

    return () => {
      subscribedNodes.delete(node);
      detachIfEmpty();
    };
  }, [disabled]);

  return ref;
}

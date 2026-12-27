import { useCallback, useState } from 'react';

const STORAGE_PREFIX = 'speczero_cta_pair_';

function readInitialSelection(pairId, fallback) {
  if (!pairId || typeof window === 'undefined') return fallback;
  try {
    const saved = window.sessionStorage.getItem(`${STORAGE_PREFIX}${pairId}`);
    if (saved === 'first' || saved === 'second') return saved;
  } catch {
    // Ignore storage access errors in restricted browsing modes
  }
  return fallback;
}

/**
 * Coordinates a pair of CTA buttons whose white (primary) and dark-grey (outline/secondary)
 * contrast reverses symmetrically on hover, focus, or click.
 */
export const REVERSIBLE_WHITE_STYLE =
  'border border-white/80 bg-gradient-to-r from-[#ffffff] via-[#f0f2f5] to-[#dfe2e8] text-[#08090b] shadow-[0_8px_24px_-6px_rgba(255,255,255,0.34)] hover:brightness-105';

export const REVERSIBLE_GREY_STYLE =
  'border border-white/24 bg-[#16181c]/75 text-white hover:border-white/55 hover:bg-[#24262b]';

export function useReversibleButtonPair(pairId, defaultSelected = 'first') {
  const [selected, setSelected] = useState(() =>
    readInitialSelection(pairId, defaultSelected)
  );
  const [hovered, setHovered] = useState(null);

  const commitSelection = useCallback(
    (key) => {
      setSelected(key);
      if (!pairId || typeof window === 'undefined') return;
      try {
        window.sessionStorage.setItem(`${STORAGE_PREFIX}${pairId}`, key);
      } catch {
        // Ignore storage write failures
      }
    },
    [pairId]
  );

  const activeKey = hovered ?? selected;

  const isPrimary = useCallback((key) => activeKey === key, [activeKey]);

  const getVariant = useCallback(
    (key, inactiveVariant = 'outline') =>
      activeKey === key ? 'primary' : inactiveVariant,
    [activeKey]
  );

  const getInteractionProps = useCallback(
    (key) => ({
      onMouseEnter: () => setHovered(key),
      onFocus: () => setHovered(key),
      onPointerDown: () => commitSelection(key),
    }),
    [commitSelection]
  );

  const groupProps = {
    onMouseLeave: () => setHovered(null),
    onBlur: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) {
        setHovered(null);
      }
    },
  };

  return {
    activeKey,
    selected,
    isPrimary,
    getVariant,
    getInteractionProps,
    commitSelection,
    groupProps,
  };
}

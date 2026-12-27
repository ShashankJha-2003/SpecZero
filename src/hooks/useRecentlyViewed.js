import { useCallback, useEffect, useState } from 'react';

const RECENTLY_VIEWED_KEY = 'ironspec_recently_viewed_ids_v1';
const MAX_RECENTLY_VIEWED = 8;

function readStoredHistory() {
  try {
    const raw = window.localStorage.getItem(RECENTLY_VIEWED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

/**
 * Lightweight local recently-viewed product ID history.
 * Deduplicates entries, orders most-recently-viewed first, and enforces a max limit.
 */
export function useRecentlyViewed() {
  const [viewedIds, setViewedIds] = useState(readStoredHistory);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(viewedIds));
    } catch {
      // Ignore private-mode storage errors
    }
  }, [viewedIds]);

  const recordView = useCallback((productId) => {
    if (!productId || typeof productId !== 'string') return;
    setViewedIds((prev) => {
      const deduped = [productId, ...prev.filter((id) => id !== productId)];
      return deduped.slice(0, MAX_RECENTLY_VIEWED);
    });
  }, []);

  const clearHistory = useCallback(() => {
    setViewedIds([]);
  }, []);

  return { viewedIds, recordView, clearHistory, maxHistory: MAX_RECENTLY_VIEWED };
}

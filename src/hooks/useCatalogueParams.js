import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CATALOGUE_PRICE_BOUNDS, SORT_OPTIONS } from '@/constants/categories';

const VALID_SORT_VALUES = new Set(SORT_OPTIONS.map((o) => o.value));

function parseList(raw) {
  if (!raw) return [];
  return String(raw)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeConditionParam(list) {
  const map = { excellent: 'Excellent', good: 'Good', fair: 'Fair' };
  return list.map((item) => map[item.toLowerCase()] || item);
}

/**
 * URL-synchronized catalogue state powered by React Router searchParams.
 * Preserves search, category, subcategory, multi-select filters, dynamic specs,
 * sorting, and pagination across refreshes and shareable links.
 */
export function useCatalogueParams() {
  const [searchParams, setSearchParams] = useSearchParams();

  const state = useMemo(() => {
    const q = searchParams.get('q') || '';
    const category = searchParams.get('category') || '';
    const subcategory = category ? searchParams.get('subcategory') || '' : '';

    const rawMin = searchParams.get('minPrice');
    const rawMax = searchParams.get('maxPrice');
    const minPrice = rawMin !== null && rawMin !== '' && !Number.isNaN(Number(rawMin)) ? Number(rawMin) : null;
    const maxPrice = rawMax !== null && rawMax !== '' && !Number.isNaN(Number(rawMax)) ? Number(rawMax) : null;

    const conditions = normalizeConditionParam(parseList(searchParams.get('condition')));
    const brands = parseList(searchParams.get('brand'));
    const availability = parseList(searchParams.get('availability'));

    const specs = {};
    for (const [key, value] of searchParams.entries()) {
      if (key.startsWith('spec_')) {
        const specKey = key.slice(5);
        const list = parseList(value);
        if (specKey && list.length > 0) {
          specs[specKey] = list;
        }
      }
    }

    const rawSort = searchParams.get('sort') || 'featured';
    const sort = VALID_SORT_VALUES.has(rawSort) ? rawSort : 'featured';
    const page = Math.max(1, Number(searchParams.get('page')) || 1);
    const limit = [8, 12, 16].includes(Number(searchParams.get('limit')))
      ? Number(searchParams.get('limit'))
      : 12;

    return {
      q,
      category,
      subcategory,
      minPrice,
      maxPrice,
      conditions,
      brands,
      availability,
      specs,
      sort,
      page,
      limit,
    };
  }, [searchParams]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (state.category) count += 1;
    if (state.subcategory) count += 1;
    if (state.minPrice !== null && state.minPrice > CATALOGUE_PRICE_BOUNDS.MIN) count += 1;
    if (state.maxPrice !== null && state.maxPrice < CATALOGUE_PRICE_BOUNDS.MAX) count += 1;
    count += state.conditions.length;
    count += state.brands.length;
    count += state.availability.length;
    Object.values(state.specs).forEach((vals) => {
      count += vals.length;
    });
    return count;
  }, [state]);

  const commitParams = useCallback(
    (mutator, { replace = false } = {}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          mutator(next);
          return next;
        },
        { replace }
      );
    },
    [setSearchParams]
  );

  const clearSpecParams = (paramsObj) => {
    const keysToRemove = [];
    for (const key of paramsObj.keys()) {
      if (key.startsWith('spec_')) keysToRemove.push(key);
    }
    keysToRemove.forEach((k) => paramsObj.delete(k));
  };

  const setSearch = useCallback(
    (query) => {
      commitParams(
        (next) => {
          const trimmed = String(query || '').trim();
          if (trimmed) next.set('q', trimmed);
          else next.delete('q');
          next.delete('page');
        },
        { replace: true }
      );
    },
    [commitParams]
  );

  const setCategory = useCallback(
    (categorySlug, subSlug = '') => {
      commitParams((next) => {
        if (categorySlug) next.set('category', categorySlug);
        else next.delete('category');

        if (categorySlug && subSlug) next.set('subcategory', subSlug);
        else next.delete('subcategory');

        clearSpecParams(next);
        next.delete('page');
      });
    },
    [commitParams]
  );

  const setSubcategory = useCallback(
    (subSlug) => {
      commitParams((next) => {
        if (subSlug) next.set('subcategory', subSlug);
        else next.delete('subcategory');
        clearSpecParams(next);
        next.delete('page');
      });
    },
    [commitParams]
  );

  const applyFilters = useCallback(
    (draft) => {
      commitParams((next) => {
        if (draft.category) next.set('category', draft.category);
        else next.delete('category');

        if (draft.category && draft.subcategory) next.set('subcategory', draft.subcategory);
        else next.delete('subcategory');

        if (
          draft.minPrice !== null &&
          draft.minPrice !== '' &&
          Number(draft.minPrice) > CATALOGUE_PRICE_BOUNDS.MIN
        ) {
          next.set('minPrice', String(draft.minPrice));
        } else {
          next.delete('minPrice');
        }

        if (
          draft.maxPrice !== null &&
          draft.maxPrice !== '' &&
          Number(draft.maxPrice) < CATALOGUE_PRICE_BOUNDS.MAX
        ) {
          next.set('maxPrice', String(draft.maxPrice));
        } else {
          next.delete('maxPrice');
        }

        if (draft.conditions?.length) {
          next.set(
            'condition',
            draft.conditions.map((c) => c.toLowerCase()).join(',')
          );
        } else {
          next.delete('condition');
        }

        if (draft.brands?.length) {
          next.set('brand', draft.brands.join(','));
        } else {
          next.delete('brand');
        }

        if (draft.availability?.length) {
          next.set('availability', draft.availability.join(','));
        } else {
          next.delete('availability');
        }

        clearSpecParams(next);
        Object.entries(draft.specs || {}).forEach(([specKey, values]) => {
          if (Array.isArray(values) && values.length > 0) {
            next.set(`spec_${specKey}`, values.join(','));
          }
        });

        next.delete('page');
      });
    },
    [commitParams]
  );

  const removeFilter = useCallback(
    (type, value = '', specKey = '') => {
      commitParams((next) => {
        if (type === 'q') next.delete('q');
        if (type === 'category') {
          next.delete('category');
          next.delete('subcategory');
          clearSpecParams(next);
        }
        if (type === 'subcategory') {
          next.delete('subcategory');
          clearSpecParams(next);
        }
        if (type === 'price') {
          next.delete('minPrice');
          next.delete('maxPrice');
        }
        if (type === 'condition') {
          const remaining = parseList(next.get('condition')).filter(
            (item) => item.toLowerCase() !== String(value).toLowerCase()
          );
          if (remaining.length) next.set('condition', remaining.join(','));
          else next.delete('condition');
        }
        if (type === 'brand') {
          const remaining = parseList(next.get('brand')).filter(
            (item) => item.toLowerCase() !== String(value).toLowerCase()
          );
          if (remaining.length) next.set('brand', remaining.join(','));
          else next.delete('brand');
        }
        if (type === 'availability') {
          const remaining = parseList(next.get('availability')).filter(
            (item) => item.toLowerCase() !== String(value).toLowerCase()
          );
          if (remaining.length) next.set('availability', remaining.join(','));
          else next.delete('availability');
        }
        if (type === 'spec' && specKey) {
          const paramKey = `spec_${specKey}`;
          const remaining = parseList(next.get(paramKey)).filter(
            (item) => item.toLowerCase() !== String(value).toLowerCase()
          );
          if (remaining.length) next.set(paramKey, remaining.join(','));
          else next.delete(paramKey);
        }
        next.delete('page');
      });
    },
    [commitParams]
  );

  const setSort = useCallback(
    (sortVal) => {
      commitParams((next) => {
        if (sortVal && sortVal !== 'featured') next.set('sort', sortVal);
        else next.delete('sort');
        next.delete('page');
      });
    },
    [commitParams]
  );

  const setPage = useCallback(
    (pageNum) => {
      commitParams((next) => {
        if (pageNum > 1) next.set('page', String(pageNum));
        else next.delete('page');
      });
    },
    [commitParams]
  );

  const setLimit = useCallback(
    (limitNum) => {
      commitParams((next) => {
        if (Number(limitNum) !== 12) next.set('limit', String(limitNum));
        else next.delete('limit');
        next.delete('page');
      });
    },
    [commitParams]
  );

  const clearAll = useCallback(() => {
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return {
    state,
    activeFilterCount,
    hasActiveCriteria: activeFilterCount > 0 || Boolean(state.q),
    setSearch,
    setCategory,
    setSubcategory,
    applyFilters,
    removeFilter,
    setSort,
    setPage,
    setLimit,
    clearAll,
  };
}

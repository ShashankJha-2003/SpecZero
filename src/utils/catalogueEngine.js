import { AVAILABILITY_STATES } from '@/constants/conditions';
import { getSpecFiltersForSelection } from '@/constants/categories';

export function getProductAvailabilityBucket(product) {
  const stock = Number(product?.stock) || 0;
  if (
    product?.status === AVAILABILITY_STATES.SOLD ||
    product?.status === AVAILABILITY_STATES.RESERVED ||
    stock <= 0
  ) {
    return 'out_of_stock';
  }
  if (product?.status === AVAILABILITY_STATES.LOW_STOCK || stock <= 2) {
    return 'limited_stock';
  }
  return 'in_stock';
}

function matchesSearchQuery(product, query) {
  const needle = String(query || '').trim().toLowerCase();
  if (!needle) return true;

  const tokens = needle.split(/\s+/).filter(Boolean);
  const specText = Object.values(product.specifications || {}).join(' ');
  const haystack = [
    product.name,
    product.brand,
    product.model,
    product.sku,
    product.category,
    product.subcategory,
    product.condition,
    product.description,
    specText,
    ...(product.specs || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

export function filterProducts(products, filters = {}) {
  const {
    q = '',
    category = '',
    subcategory = '',
    minPrice = null,
    maxPrice = null,
    conditions = [],
    brands = [],
    availability = [],
    specs = {},
  } = filters;

  const normalizedConditions = conditions.map((c) => c.toLowerCase());
  const normalizedBrands = brands.map((b) => b.toLowerCase());
  const normalizedAvailability = availability.map((a) => a.toLowerCase());

  return products.filter((product) => {
    if (category && product.category !== category) return false;
    if (subcategory && product.subcategory !== subcategory) return false;
    if (!matchesSearchQuery(product, q)) return false;

    const price = Number(product.price) || 0;
    if (minPrice !== null && minPrice !== '' && price < Number(minPrice)) return false;
    if (maxPrice !== null && maxPrice !== '' && price > Number(maxPrice)) return false;

    if (
      normalizedConditions.length > 0 &&
      !normalizedConditions.includes(String(product.condition || '').toLowerCase())
    ) {
      return false;
    }

    if (
      normalizedBrands.length > 0 &&
      !normalizedBrands.includes(String(product.brand || '').toLowerCase())
    ) {
      return false;
    }

    if (
      normalizedAvailability.length > 0 &&
      !normalizedAvailability.includes(getProductAvailabilityBucket(product))
    ) {
      return false;
    }

    for (const [specKey, selectedValues] of Object.entries(specs || {})) {
      if (!Array.isArray(selectedValues) || selectedValues.length === 0) continue;
      const productVal = String(product.specifications?.[specKey] || '').toLowerCase();
      const matched = selectedValues.some((val) => productVal === String(val).toLowerCase());
      if (!matched) return false;
    }

    return true;
  });
}

export function sortProducts(products, sortKey = 'featured') {
  const list = [...products];
  switch (sortKey) {
    case 'price-low':
      return list.sort((a, b) => Number(a.price) - Number(b.price));
    case 'price-high':
      return list.sort((a, b) => Number(b.price) - Number(a.price));
    case 'newest':
      return list.sort(
        (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
      );
    case 'name-asc':
      return list.sort((a, b) => String(a.name).localeCompare(String(b.name)));
    case 'featured':
    default:
      return list.sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) {
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
        }
        return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
      });
  }
}

export function paginateProducts(products, page = 1, limit = 12) {
  const safeLimit = Math.max(1, Number(limit) || 12);
  const total = products.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const startIndex = (currentPage - 1) * safeLimit;
  const items = products.slice(startIndex, startIndex + safeLimit);

  return {
    items,
    pagination: {
      page: currentPage,
      limit: safeLimit,
      total,
      totalPages,
      startItem: total === 0 ? 0 : startIndex + 1,
      endItem: Math.min(startIndex + safeLimit, total),
    },
  };
}

export function extractDynamicSpecFacets(allProducts, categorySlug, subcategorySlug = '') {
  const schema = getSpecFiltersForSelection(categorySlug, subcategorySlug);
  if (!schema.length) return [];

  const scopedProducts = allProducts.filter((item) => {
    if (categorySlug && item.category !== categorySlug) return false;
    if (subcategorySlug && item.subcategory !== subcategorySlug) return false;
    return true;
  });

  return schema
    .map((specDef) => {
      const counts = new Map();
      scopedProducts.forEach((product) => {
        const value = product.specifications?.[specDef.key];
        if (!value) return;
        counts.set(value, (counts.get(value) || 0) + 1);
      });

      const options = [...counts.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([value, count]) => ({ value, label: value, count }));

      return { ...specDef, options };
    })
    .filter((group) => group.options.length > 0);
}

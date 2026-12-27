import apiClient from './apiClient';
import { MOCK_CATALOGUE_PRODUCTS } from '@/mocks/catalogueData';
import { enrichProductDetails } from '@/mocks/productDetailsEnricher';
import { CORE_BRANDS } from '@/constants/categories';
import {
  extractDynamicSpecFacets,
  filterProducts,
  paginateProducts,
  sortProducts,
} from '@/utils/catalogueEngine';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_API !== 'false';

function scoreRelatedCandidate(base, candidate) {
  let score = 0;
  if (candidate.category === base.category) score += 50;
  if (candidate.subcategory && candidate.subcategory === base.subcategory) score += 20;
  if (candidate.brand === base.brand) score += 8;

  // Matching specifications overlap
  const baseSpecs = base.specifications || {};
  const candSpecs = candidate.specifications || {};
  Object.entries(baseSpecs).forEach(([key, val]) => {
    if (val && candSpecs[key] && String(candSpecs[key]).toLowerCase() === String(val).toLowerCase()) {
      score += 10;
    }
  });

  // Price proximity bonus (within +/- 35%)
  const basePrice = Number(base.price) || 1;
  const candPrice = Number(candidate.price) || 0;
  const priceDiffRatio = Math.abs(candPrice - basePrice) / basePrice;
  if (priceDiffRatio <= 0.25) score += 16;
  else if (priceDiffRatio <= 0.45) score += 8;

  // Slightly prioritize in-stock items for better customer discovery
  if (Number(candidate.stock) > 0) score += 5;

  return score;
}

/**
 * Reusable Product Service Boundary.
 * Decouples UI pages from filtering/sorting/detail enrichment and mock-vs-REST switching.
 */
export const productService = {
  async getProducts(query = {}, { signal } = {}) {
    if (USE_MOCK_DATA) {
      if (signal?.aborted) {
        const abortErr = new Error('Aborted');
        abortErr.name = 'CanceledError';
        throw abortErr;
      }

      const filtered = filterProducts(MOCK_CATALOGUE_PRODUCTS, query);
      const sorted = sortProducts(filtered, query.sort || 'featured');
      const { items, pagination } = paginateProducts(
        sorted,
        query.page || 1,
        query.limit || 12
      );

      const categoryScoped = query.category
        ? MOCK_CATALOGUE_PRODUCTS.filter((p) => p.category === query.category)
        : MOCK_CATALOGUE_PRODUCTS;

      const availableBrands = [
        ...new Set([...CORE_BRANDS, ...categoryScoped.map((p) => p.brand)]),
      ].filter((brand) =>
        query.category
          ? categoryScoped.some((p) => p.brand.toLowerCase() === brand.toLowerCase()) ||
            CORE_BRANDS.includes(brand)
          : true
      );

      const specFacets = extractDynamicSpecFacets(
        MOCK_CATALOGUE_PRODUCTS,
        query.category,
        query.subcategory
      );

      return {
        items,
        pagination,
        facets: {
          brands: availableBrands,
          specs: specFacets,
          totalCatalogueCount: MOCK_CATALOGUE_PRODUCTS.length,
        },
        isMock: true,
      };
    }

    const res = await apiClient.get('/products', { params: query, signal });
    const data = res?.data || res;
    return {
      items: data.items || data.products || [],
      pagination: data.pagination || {
        page: Number(query.page || 1),
        limit: Number(query.limit || 12),
        total: (data.items || []).length,
        totalPages: 1,
        startItem: 1,
        endItem: (data.items || []).length,
      },
      facets: data.facets || { brands: CORE_BRANDS, specs: [] },
      isMock: false,
    };
  },

  async getProductById(productId, { signal } = {}) {
    if (USE_MOCK_DATA) {
      if (signal?.aborted) {
        const abortErr = new Error('Aborted');
        abortErr.name = 'CanceledError';
        throw abortErr;
      }

      const found = MOCK_CATALOGUE_PRODUCTS.find((p) => p.id === productId);
      if (!found) {
        const err = new Error(`No hardware listing found for product ID "${productId}".`);
        err.status = 404;
        throw err;
      }
      return { product: enrichProductDetails(found), isMock: true };
    }

    const res = await apiClient.get(`/products/${encodeURIComponent(productId)}`, { signal });
    const record = res?.data || res;
    return {
      product: record?.technicalSpecs ? record : enrichProductDetails(record),
      isMock: false,
    };
  },

  async getRelatedProducts(baseProduct, { limit = 4, signal } = {}) {
    if (!baseProduct?.id) return [];

    if (USE_MOCK_DATA) {
      if (signal?.aborted) return [];
      const candidates = MOCK_CATALOGUE_PRODUCTS.filter((p) => p.id !== baseProduct.id);
      return candidates
        .map((candidate) => ({
          product: candidate,
          score: scoreRelatedCandidate(baseProduct, candidate),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((entry) => entry.product);
    }

    const res = await apiClient.get('/products', {
      params: { category: baseProduct.category, limit: limit + 1 },
      signal,
    });
    const list = res?.data?.items || res?.items || [];
    return list.filter((p) => p.id !== baseProduct.id).slice(0, limit);
  },

  async getProductsByIds(ids = [], { excludeId = '', limit = 4, signal } = {}) {
    const cleanIds = ids.filter((id) => id && id !== excludeId).slice(0, limit);
    if (cleanIds.length === 0) return [];

    if (USE_MOCK_DATA) {
      if (signal?.aborted) return [];
      const byId = new Map(MOCK_CATALOGUE_PRODUCTS.map((p) => [p.id, p]));
      return cleanIds.map((id) => byId.get(id)).filter(Boolean);
    }

    const res = await apiClient.get('/products', {
      params: { ids: cleanIds.join(',') },
      signal,
    });
    const list = res?.data?.items || res?.items || [];
    const byId = new Map(list.map((p) => [p.id, p]));
    return cleanIds.map((id) => byId.get(id)).filter(Boolean);
  },

  /**
   * Synchronously resolves available specification filter facets for a draft
   * category/subcategory selection so the FilterSidebar updates dynamically
   * before the user clicks Apply Filters.
   */
  getSpecFacetsForSelection(categorySlug, subcategorySlug = '') {
    if (!categorySlug) return [];
    if (USE_MOCK_DATA) {
      return extractDynamicSpecFacets(
        MOCK_CATALOGUE_PRODUCTS,
        categorySlug,
        subcategorySlug
      );
    }
    return [];
  },
};

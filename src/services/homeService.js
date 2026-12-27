import apiClient from './apiClient';
import {
  MOCK_FEATURED_PRODUCTS,
  MOCK_HOME_CATEGORIES,
  MOCK_RECENTLY_ADDED_PRODUCTS,
  PLACEHOLDER_TESTIMONIALS,
} from '@/mocks/homepageData';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_API !== 'false';

/**
 * Homepage data service boundary.
 * Serves isolated development mock data until backend /api/v1 endpoints are live.
 */
export const homeService = {
  isMockMode: USE_MOCK_DATA,

  getInitialHomepageData() {
    if (!USE_MOCK_DATA) return null;
    return {
      categories: MOCK_HOME_CATEGORIES,
      featuredProducts: MOCK_FEATURED_PRODUCTS,
      recentlyAddedProducts: MOCK_RECENTLY_ADDED_PRODUCTS,
      testimonials: PLACEHOLDER_TESTIMONIALS,
      isMock: true,
    };
  },

  async getHomepageData() {
    if (USE_MOCK_DATA) {
      return {
        categories: MOCK_HOME_CATEGORIES,
        featuredProducts: MOCK_FEATURED_PRODUCTS,
        recentlyAddedProducts: MOCK_RECENTLY_ADDED_PRODUCTS,
        testimonials: PLACEHOLDER_TESTIMONIALS,
        isMock: true,
      };
    }

    const [categoriesRes, featuredRes, recentRes] = await Promise.all([
      apiClient.get('/categories'),
      apiClient.get('/products', { params: { featured: true, limit: 4 } }),
      apiClient.get('/products', { params: { sort: 'newest', limit: 4 } }),
    ]);

    return {
      categories: categoriesRes?.data || categoriesRes || [],
      featuredProducts: featuredRes?.data?.items || featuredRes?.items || [],
      recentlyAddedProducts: recentRes?.data?.items || recentRes?.items || [],
      testimonials: PLACEHOLDER_TESTIMONIALS,
      isMock: false,
    };
  },
};

import apiClient from './apiClient';
import { CATALOGUE_CATEGORIES } from '@/constants/categories';
import { MOCK_CATALOGUE_PRODUCTS } from '@/mocks/catalogueData';

const USE_MOCK_DATA = import.meta.env.VITE_USE_MOCK_API !== 'false';

export const categoryService = {
  async getCategories({ signal } = {}) {
    if (USE_MOCK_DATA) {
      return CATALOGUE_CATEGORIES.map((category) => {
        const matching = MOCK_CATALOGUE_PRODUCTS.filter(
          (product) => product.category === category.slug
        );
        const prices = matching.map((p) => Number(p.price)).filter((n) => n > 0);

        const subcategoriesWithCounts = category.subcategories.map((sub) => ({
          ...sub,
          itemCount: matching.filter((p) => p.subcategory === sub.slug).length,
        }));

        return {
          ...category,
          subcategories: subcategoriesWithCounts,
          itemCount: matching.length,
          startingPrice: prices.length ? Math.min(...prices) : null,
          isMock: true,
        };
      });
    }

    const res = await apiClient.get('/categories', { signal });
    return res?.data || res || [];
  },
};

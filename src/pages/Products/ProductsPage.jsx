import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FolderOpen, SearchX, SlidersHorizontal } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import {
  CATALOGUE_CATEGORIES,
  CORE_BRANDS,
  getCategoryBySlug,
  getSubcategoryBySlug,
} from '@/constants/categories';
import { productService } from '@/services/productService';
import { categoryService } from '@/services/categoryService';
import { useCatalogueParams } from '@/hooks/useCatalogueParams';
import { useWishlist } from '@/hooks/useWishlist';
import { useCart } from '@/hooks/useCart';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Pagination } from '@/components/common/Pagination';
import { ProductCard } from '@/components/product/ProductCard';
import { CategoryShortcutsBar } from '@/components/product/CategoryShortcutsBar';
import { CatalogueSearchBar } from '@/components/product/CatalogueSearchBar';
import { CatalogueToolbar } from '@/components/product/CatalogueToolbar';
import { ActiveFilterChips } from '@/components/product/ActiveFilterChips';
import { FilterSidebar } from '@/components/product/FilterSidebar';
import { MobileFilterDrawer } from '@/components/product/MobileFilterDrawer';
import { ProductCardSkeleton } from '@/components/feedback/SkeletonLoader';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { cn } from '@/utils/cn';

const INITIAL_PAGINATION = {
  page: 1,
  limit: 12,
  total: 0,
  totalPages: 1,
  startItem: 0,
  endItem: 0,
};

export function ProductsPage() {
  const {
    state,
    activeFilterCount,
    hasActiveCriteria,
    setSearch,
    setCategory,
    setSubcategory,
    applyFilters,
    removeFilter,
    setSort,
    setPage,
    setLimit,
    clearAll,
  } = useCatalogueParams();

  const { isWishlisted, toggleWishlist } = useWishlist();
  const { addToCart, getItemQuantity } = useCart();

  const [categories, setCategories] = useState(CATALOGUE_CATEGORIES);
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(INITIAL_PAGINATION);
  const [availableBrands, setAvailableBrands] = useState(CORE_BRANDS);
  const [totalCatalogueCount, setTotalCatalogueCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadNonce, setReloadNonce] = useState(0);

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const catalogueTopRef = useRef(null);

  // Load enriched category metadata with live unit counts
  useEffect(() => {
    const controller = new AbortController();
    categoryService
      .getCategories({ signal: controller.signal })
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setCategories(list);
          setTotalCatalogueCount(list.reduce((sum, c) => sum + (c.itemCount || 0), 0));
        }
      })
      .catch(() => {
        // Fallback smoothly to static category taxonomy
      });
    return () => controller.abort();
  }, []);

  // Fetch filtered, sorted, paginated catalogue whenever URL state changes
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');

    productService
      .getProducts(state, { signal: controller.signal })
      .then((result) => {
        if (controller.signal.aborted) return;
        setProducts(result.items || []);
        setPagination(result.pagination || INITIAL_PAGINATION);
        if (result.facets?.brands?.length) {
          setAvailableBrands(result.facets.brands);
        }
        if (typeof result.facets?.totalCatalogueCount === 'number') {
          setTotalCatalogueCount(result.facets.totalCatalogueCount);
        }
        setLoading(false);
      })
      .catch((err) => {
        if (controller.signal.aborted || err?.name === 'CanceledError' || err?.name === 'AbortError') {
          return;
        }
        setError(err?.message || 'Could not load the hardware catalogue. Please try again.');
        setLoading(false);
      });

    return () => controller.abort();
  }, [state, reloadNonce]);

  const activeCategoryObj = useMemo(
    () => getCategoryBySlug(state.category),
    [state.category]
  );

  const activeSubcategoryObj = useMemo(
    () => getSubcategoryBySlug(state.category, state.subcategory),
    [state.category, state.subcategory]
  );

  // Update browser tab title dynamically
  useEffect(() => {
    if (activeSubcategoryObj && activeCategoryObj) {
      document.title = `${activeSubcategoryObj.name} · ${activeCategoryObj.name} | SpecZero`;
    } else if (activeCategoryObj) {
      document.title = `${activeCategoryObj.name} | SpecZero`;
    } else if (state.q) {
      document.title = `Search "${state.q}" | SpecZero`;
    } else {
      document.title = 'Explore Our Collection | SpecZero';
    }
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [activeCategoryObj, activeSubcategoryObj, state.q]);

  const breadcrumbItems = useMemo(() => {
    const trail = [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'Products', to: state.category ? ROUTES.PRODUCTS : undefined },
    ];
    if (activeCategoryObj) {
      trail.push({
        label: activeCategoryObj.name,
        to: activeSubcategoryObj
          ? `${ROUTES.PRODUCTS}?category=${encodeURIComponent(activeCategoryObj.slug)}`
          : undefined,
      });
    }
    if (activeSubcategoryObj) {
      trail.push({ label: activeSubcategoryObj.name });
    }
    return trail;
  }, [state.category, activeCategoryObj, activeSubcategoryObj]);

  const handlePageChange = useCallback(
    (nextPage) => {
      setPage(nextPage);
      if (catalogueTopRef.current) {
        catalogueTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [setPage]
  );

  const emptyStateConfig = useMemo(() => {
    if (state.q) {
      return {
        icon: SearchX,
        title: `No results found for "${state.q}"`,
        description:
          'Check for spelling variations, search by brand or component spec (such as ThinkPad, RTX, 16GB, QHD), or clear active filters.',
        actionLabel: 'Clear Search',
        onAction: () => setSearch(''),
        secondaryActionLabel: activeFilterCount > 0 ? 'Clear All Filters' : '',
        onSecondaryAction: activeFilterCount > 0 ? clearAll : null,
      };
    }

    if (activeCategoryObj && activeFilterCount <= (state.subcategory ? 2 : 1)) {
      return {
        icon: FolderOpen,
        title: `No products listed in ${activeSubcategoryObj?.name || activeCategoryObj.name}`,
        description:
          'No inventory currently matches this category selection. Explore all available hardware categories instead.',
        actionLabel: 'View All Products',
        onAction: clearAll,
      };
    }

    return {
      icon: SlidersHorizontal,
      title: 'No products match your selected filters',
      description:
        'Try widening your INR price range, selecting additional condition grades, or clearing one or more specification filters.',
      actionLabel: 'Clear All Filters',
      onAction: clearAll,
    };
  }, [
    state.q,
    state.subcategory,
    activeCategoryObj,
    activeSubcategoryObj,
    activeFilterCount,
    setSearch,
    clearAll,
  ]);

  const gridClassName = cn(
    'grid grid-cols-2 gap-x-3.5 gap-y-9 sm:gap-x-6 sm:gap-y-11 md:grid-cols-3 lg:gap-x-7 lg:gap-y-12',
    sidebarOpen ? 'lg:grid-cols-2 xl:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4'
  );

  return (
    <div className="pb-20 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-6 sm:space-y-8">
        {/* Breadcrumb Trail */}
        <Breadcrumbs items={breadcrumbItems} />

        {/* Catalogue Page Header Band */}
        <header className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] p-6 sm:p-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(36,38,43,0.45),transparent_68%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(36,38,43,0.38),transparent_70%)]"
          />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <h1 className="text-section-title font-bold text-[#f5f6fa]">
                {activeSubcategoryObj
                  ? activeSubcategoryObj.name
                  : activeCategoryObj
                    ? activeCategoryObj.name
                    : (
                      <>
                        Explore Our <span className="text-gradient-sport">Collection</span>
                      </>
                    )}
              </h1>

              <p className="text-body-lg mt-3 max-w-2xl text-ink-secondary">
                Browse tested pre-owned laptops, desktops, monitors, GPUs, memory, and workspace
                accessories with clear specs and INR pricing.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:flex-col lg:items-end">
              <div className="inline-flex items-center gap-2.5 rounded-[var(--radius-control)] border border-white/15 bg-[#080d1b]/75 px-4 py-2.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-brand-cyan" />
                <span className="font-mono text-sm font-bold text-white tabular-nums">
                  {loading ? '—' : pagination.total}{' '}
                  <span className="font-normal text-ink-secondary">
                    {pagination.total === 1 ? 'Product' : 'Products'}
                  </span>
                </span>
                {totalCatalogueCount > 0 && pagination.total !== totalCatalogueCount ? (
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    / {totalCatalogueCount} total
                  </span>
                ) : null}
              </div>
            </div>
          </div>

          {/* Integrated Debounced Search Field */}
          <div className="relative mt-6 max-w-3xl">
            <CatalogueSearchBar value={state.q} onChangeSearch={setSearch} />
          </div>
        </header>

        {/* Category & Dynamic Subcategory Shortcuts */}
        <section aria-label="Category shortcuts">
          <CategoryShortcutsBar
            categories={categories}
            activeCategory={state.category}
            activeSubcategory={state.subcategory}
            totalCount={totalCatalogueCount}
            onSelectCategory={(slug) => setCategory(slug)}
            onSelectSubcategory={(subSlug) => setSubcategory(subSlug)}
          />
        </section>

        {/* Scroll Anchor for Pagination */}
        <div ref={catalogueTopRef} className="scroll-mt-24 space-y-4">
          {/* Sorting, Page Size & Filter Controls Toolbar */}
          <CatalogueToolbar
            pagination={pagination}
            loading={loading}
            sort={state.sort}
            limit={state.limit}
            activeFilterCount={activeFilterCount}
            sidebarOpen={sidebarOpen}
            onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
            onOpenMobileDrawer={() => setMobileDrawerOpen(true)}
            onSortChange={setSort}
            onLimitChange={setLimit}
          />

          {/* Removable Active Filter Chips */}
          {hasActiveCriteria ? (
            <ActiveFilterChips
              state={state}
              onRemoveFilter={removeFilter}
              onClearAll={clearAll}
            />
          ) : null}
        </div>

        {/* Main 2-Pane Catalogue Layout: Collapsible Desktop Filter Sidebar + Product Grid */}
        <div className="flex items-start gap-7 xl:gap-8">
          {sidebarOpen ? (
            <aside
              aria-label="Filter sidebar"
              className="sticky top-24 hidden w-[300px] shrink-0 lg:block xl:w-[320px]"
            >
              <FilterSidebar
                appliedState={state}
                categories={categories}
                availableBrands={availableBrands}
                onApply={applyFilters}
                onClearAll={clearAll}
              />
            </aside>
          ) : null}

          <main className="min-w-0 flex-1 space-y-8">
            {error ? (
              <ErrorState
                title="Unable to load products"
                message={error}
                onRetry={() => setReloadNonce((n) => n + 1)}
              />
            ) : loading ? (
              <div className={gridClassName} aria-label="Loading products">
                {Array.from({ length: Math.min(state.limit, 8) }).map((_, index) => (
                  <ProductCardSkeleton key={index} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <EmptyState
                icon={emptyStateConfig.icon}
                title={emptyStateConfig.title}
                description={emptyStateConfig.description}
                actionLabel={emptyStateConfig.actionLabel}
                onAction={emptyStateConfig.onAction}
                secondaryActionLabel={emptyStateConfig.secondaryActionLabel}
                onSecondaryAction={emptyStateConfig.onSecondaryAction}
              />
            ) : (
              <>
                <div className={gridClassName}>
                  {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      actionVariant="details"
                      enableTilt
                      compactMobile
                      isWishlisted={isWishlisted(product.id)}
                      cartQuantity={getItemQuantity(product.id)}
                      onToggleWishlist={toggleWishlist}
                      onAddToCart={(item) => addToCart(item, 1)}
                    />
                  ))}
                </div>

                <Pagination
                  page={pagination.page}
                  totalPages={pagination.totalPages}
                  total={pagination.total}
                  startItem={pagination.startItem}
                  endItem={pagination.endItem}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </main>
        </div>
      </div>

      {/* Responsive Mobile & Tablet Filter Drawer (< lg) */}
      <MobileFilterDrawer
        isOpen={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        appliedState={state}
        categories={categories}
        availableBrands={availableBrands}
        onApply={applyFilters}
        onClearAll={clearAll}
      />
    </div>
  );
}

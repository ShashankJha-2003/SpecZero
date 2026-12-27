import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, PackageX, Trash2 } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { getCategoryBySlug } from '@/constants/categories';
import { productService } from '@/services/productService';
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed';
import {
  REVERSIBLE_GREY_STYLE,
  REVERSIBLE_WHITE_STYLE,
  useReversibleButtonPair,
} from '@/hooks/useReversibleButtonPair';
import { cn } from '@/utils/cn';
import { Breadcrumbs } from '@/components/common/Breadcrumbs';
import { Reveal } from '@/components/common/Reveal';
import { ProductImageGallery } from '@/components/product/ProductImageGallery';
import { PurchasePanel } from '@/components/product/PurchasePanel';
import { TechnicalSpecsTable } from '@/components/product/TechnicalSpecsTable';
import { ConditionReportCard } from '@/components/product/ConditionReportCard';
import { ProductDescriptionSection } from '@/components/product/ProductDescriptionSection';
import { ProductShelfSection } from '@/components/product/ProductShelfSection';
import { Skeleton } from '@/components/feedback/SkeletonLoader';
import { ErrorState } from '@/components/feedback/ErrorState';

function ProductDetailsSkeleton() {
  return (
    <div className="space-y-8" aria-label="Loading product details">
      <Skeleton className="h-5 w-72" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 xl:gap-12">
        <div className="space-y-4 lg:col-span-6 xl:col-span-7">
          <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-card-lg)]" />
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
            <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-control)]" />
            <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-control)]" />
            <Skeleton className="aspect-[4/3] w-full rounded-[var(--radius-control)]" />
          </div>
        </div>
        <div className="glass-card space-y-5 rounded-[var(--radius-card-lg)] p-6 sm:p-8 lg:col-span-6 xl:col-span-5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-5 w-32" />
          </div>
          <Skeleton className="h-9 w-11/12" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-7 w-40" />
          <Skeleton className="h-28 w-full rounded-[var(--radius-card)]" />
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
            <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
          </div>
          <Skeleton className="h-12 w-full rounded-[var(--radius-control)]" />
        </div>
      </div>
    </div>
  );
}

export function ProductDetailsPage() {
  const { productId } = useParams();
  const { viewedIds, recordView, clearHistory } = useRecentlyViewed();
  const notFoundCtaPair = useReversibleButtonPair('product-notfound-cta', 'first');

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const conditionSectionRef = useRef(null);

  // Load main product details + related items
  useEffect(() => {
    if (!productId) {
      setProduct(null);
      setError({ status: 404, message: 'No product identifier was specified.' });
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    setError(null);
    setRelatedProducts([]);

    productService
      .getProductById(productId, { signal: controller.signal })
      .then(async ({ product: loaded }) => {
        if (controller.signal.aborted) return;
        setProduct(loaded);
        setLoading(false);
        recordView(loaded.id);

        const related = await productService.getRelatedProducts(loaded, {
          limit: 4,
          signal: controller.signal,
        });
        if (!controller.signal.aborted) {
          setRelatedProducts(related);
        }
      })
      .catch((err) => {
        if (
          controller.signal.aborted ||
          err?.name === 'CanceledError' ||
          err?.name === 'AbortError'
        ) {
          return;
        }
        setProduct(null);
        setError({
          status: err?.status || 500,
          message: err?.message || 'Unable to load product details. Please try again.',
        });
        setLoading(false);
      });

    return () => controller.abort();
  }, [productId, reloadNonce, recordView]);

  // Resolve recently viewed products (excluding current product)
  useEffect(() => {
    const otherIds = viewedIds.filter((id) => id !== productId);
    if (otherIds.length === 0) {
      setRecentlyViewedProducts([]);
      return undefined;
    }

    const controller = new AbortController();
    productService
      .getProductsByIds(otherIds, {
        excludeId: productId,
        limit: 4,
        signal: controller.signal,
      })
      .then((list) => {
        if (!controller.signal.aborted) {
          setRecentlyViewedProducts(list);
        }
      })
      .catch(() => {
        // Non-critical history shelf failure can fail silently
      });

    return () => controller.abort();
  }, [viewedIds, productId]);

  // Sync browser tab title
  useEffect(() => {
    if (product?.name) {
      document.title = `${product.name} | SpecZero`;
    } else if (error?.status === 404) {
      document.title = 'Product Not Found | SpecZero';
    }
    return () => {
      document.title = 'SpecZero — Power Your World. Spend Smarter.';
    };
  }, [product?.name, error?.status]);

  const categoryObj = useMemo(
    () => (product?.category ? getCategoryBySlug(product.category) : null),
    [product?.category]
  );

  const breadcrumbItems = useMemo(() => {
    const items = [
      { label: 'Home', to: ROUTES.HOME },
      { label: 'Products', to: ROUTES.PRODUCTS },
    ];
    if (categoryObj) {
      items.push({
        label: categoryObj.name,
        to: `${ROUTES.PRODUCTS}?category=${encodeURIComponent(categoryObj.slug)}`,
      });
    }
    if (product?.name) {
      items.push({ label: product.name });
    }
    return items;
  }, [categoryObj, product?.name]);

  const handleScrollToCondition = useCallback(() => {
    const target = conditionSectionRef.current || document.getElementById('condition-report');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="pb-22 pt-8 sm:pt-10 lg:pt-12">
      <div className="container-ironspec space-y-12 lg:space-y-16">
        {loading ? (
          <ProductDetailsSkeleton />
        ) : error?.status === 404 ? (
          <div className="space-y-6">
            <Breadcrumbs
              items={[
                { label: 'Home', to: ROUTES.HOME },
                { label: 'Products', to: ROUTES.PRODUCTS },
                { label: 'Product Not Found' },
              ]}
            />
            <div className="glass-card mx-auto flex max-w-2xl flex-col items-center rounded-[var(--radius-card-lg)] px-6 py-14 text-center sm:px-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-[var(--radius-card)] border border-status-error-border bg-status-error-bg text-status-error">
                <PackageX className="h-8 w-8" aria-hidden="true" />
              </div>
              <p className="mt-5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-status-error">
                404 · Listing Unavailable
              </p>
              <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                Product Not Found
              </h1>
              <p className="text-body-copy mt-3 max-w-lg text-ink-secondary">
                {error.message ||
                  'This second-hand hardware unit may have been removed or the product link is invalid.'}
              </p>
              <div
                {...notFoundCtaPair.groupProps}
                className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
              >
                <Link
                  to={ROUTES.PRODUCTS}
                  {...notFoundCtaPair.getInteractionProps('first')}
                  onClick={() => notFoundCtaPair.commitSelection('first')}
                  className={cn(
                    'inline-flex h-12 items-center gap-2 rounded-[var(--radius-control)] px-6 font-sans text-[16px] font-bold transition-all duration-200',
                    notFoundCtaPair.isPrimary('first')
                      ? REVERSIBLE_WHITE_STYLE
                      : REVERSIBLE_GREY_STYLE
                  )}
                >
                  <ArrowLeft className="h-4.5 w-4.5" aria-hidden="true" />
                  <span>Back to Catalogue</span>
                </Link>
                <Link
                  to={ROUTES.CATEGORIES}
                  {...notFoundCtaPair.getInteractionProps('second')}
                  onClick={() => notFoundCtaPair.commitSelection('second')}
                  className={cn(
                    'inline-flex h-12 items-center gap-2 rounded-[var(--radius-control)] px-6 font-sans text-[16px] font-bold transition-all duration-200',
                    notFoundCtaPair.isPrimary('second')
                      ? REVERSIBLE_WHITE_STYLE
                      : REVERSIBLE_GREY_STYLE
                  )}
                >
                  <span>Browse Categories</span>
                  <ArrowRight className="h-4.5 w-4.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : error ? (
          <ErrorState
            title="Unable to load product details"
            message={error.message}
            onRetry={() => setReloadNonce((n) => n + 1)}
          />
        ) : product ? (
          <>
            {/* Top Navigation: Breadcrumbs + Quick Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Breadcrumbs items={breadcrumbItems} />
              <Link
                to={ROUTES.PRODUCTS}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-ink-muted transition-colors hover:text-brand-cyan"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>All Products</span>
              </Link>
            </div>

            {/* Primary Two-Column Layout: Gallery Left, Product Info & Purchase Controls Right */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 xl:gap-12">
              <div className="lg:col-span-6 xl:col-span-7">
                <ProductImageGallery
                  images={product.galleryImages}
                  productName={product.name}
                  condition={product.condition}
                  imageFit={product.imageFit}
                  isMock={product.isMock}
                />
              </div>

              <div className="lg:sticky lg:top-24 lg:col-span-6 xl:col-span-5">
                <PurchasePanel
                  product={product}
                  categoryName={categoryObj?.name || ''}
                  onScrollToCondition={handleScrollToCondition}
                />
              </div>
            </div>

            {/* Technical Specifications & Physical Condition Report */}
            <div className="grid grid-cols-1 items-start gap-7 xl:grid-cols-12 xl:gap-8">
              <Reveal className="xl:col-span-6">
                <TechnicalSpecsTable
                  specs={product.technicalSpecs}
                  categoryName={categoryObj?.name || 'Hardware'}
                  iconKey={categoryObj?.iconKey || 'laptop'}
                />
              </Reveal>

              <div ref={conditionSectionRef} className="xl:col-span-6">
                <Reveal delayMs={90}>
                  <ConditionReportCard
                    report={product.conditionReport}
                    condition={product.condition}
                  />
                </Reveal>
              </div>
            </div>

            {/* Dedicated Product Description Section */}
            <Reveal>
              <ProductDescriptionSection
                descriptionDetails={product.descriptionDetails}
                productName={product.name}
              />
            </Reveal>

            {/* Related Products Shelf (Same Category, Similar Specs & Price Range) */}
            <ProductShelfSection
              id="related-products-heading"
              eyebrow="Similar Hardware"
              title="Related"
              highlight="Products"
              description={`Comparable ${categoryObj?.name?.toLowerCase() || 'hardware'} matched by category, specifications, and price range.`}
              products={relatedProducts}
              action={
                categoryObj ? (
                  <Link
                    to={`${ROUTES.PRODUCTS}?category=${encodeURIComponent(categoryObj.slug)}`}
                    className="group inline-flex items-center gap-2 rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft px-5 py-3 font-sans text-[15px] font-bold text-white transition-all hover:bg-brand-cobalt"
                  >
                    <span>More {categoryObj.name}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ) : null
              }
              className="border-t border-white/10 pt-12 lg:pt-16"
            />

            {/* Recently Viewed Products Shelf (Locally Persisted, Deduplicated) */}
            <ProductShelfSection
              id="recently-viewed-heading"
              eyebrow="Your Browsing History"
              title="Recently"
              highlight="Viewed"
              description="Quickly jump back to hardware listings you recently inspected."
              products={recentlyViewedProducts}
              action={
                <button
                  type="button"
                  onClick={clearHistory}
                  className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-white/15 bg-white/[0.04] px-4 py-2.5 font-mono text-xs font-semibold text-ink-muted transition-colors hover:border-status-error-border hover:text-status-error cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear History</span>
                </button>
              }
              className="border-t border-white/10 pt-12 lg:pt-16"
            />
          </>
        ) : null}
      </div>
    </div>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { homeService } from '@/services/homeService';
import { ErrorState } from '@/components/feedback/ErrorState';
import { HeroSection } from './sections/HeroSection';
import { TrustSection } from './sections/TrustSection';
import { CategoriesSection } from './sections/CategoriesSection';
import { FeaturedProducts } from './sections/FeaturedProducts';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { PromotionalBanner } from './sections/PromotionalBanner';
import { RecentlyAdded } from './sections/RecentlyAdded';
import { HowItWorks } from './sections/HowItWorks';
import { Testimonials } from './sections/Testimonials';
import { Newsletter } from './sections/Newsletter';

export function Home() {
  const initialData = homeService.getInitialHomepageData();
  const [data, setData] = useState(
    () =>
      initialData || {
        categories: [],
        featuredProducts: [],
        recentlyAddedProducts: [],
        testimonials: [],
        isMock: false,
      }
  );
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);

  const loadHomepage = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await homeService.getHomepageData();
      setData(response);
    } catch (err) {
      setError(err?.message || 'Unable to load storefront inventory.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (homeService.isMockMode) return;
    loadHomepage();
  }, [loadHomepage]);

  return (
    <div>
      <HeroSection />
      <TrustSection />

      {error ? (
        <div className="container-ironspec py-12">
          <ErrorState
            title="Could not load homepage inventory"
            message={error}
            onRetry={loadHomepage}
          />
        </div>
      ) : (
        <>
          <CategoriesSection categories={data.categories} loading={loading} />
          <FeaturedProducts
            products={data.featuredProducts}
            loading={loading}
            isMock={data.isMock}
          />
          <WhyChooseUs />
          <PromotionalBanner />
          <RecentlyAdded
            products={data.recentlyAddedProducts}
            loading={loading}
            isMock={data.isMock}
          />
          <HowItWorks />
          <Testimonials testimonials={data.testimonials} />
          <Newsletter />
        </>
      )}
    </div>
  );
}

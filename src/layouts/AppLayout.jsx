import { Suspense, useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useWishlist } from '@/hooks/useWishlist';
import { ScrollBackdrop } from '@/components/layout/ScrollBackdrop';
import { CustomCursor } from '@/components/feedback/CustomCursor';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';

function PageTransitionFallback() {
  return (
    <div className="container-ironspec flex min-h-[60vh] items-center justify-center py-20">
      <LoadingSpinner centered label="Loading..." />
    </div>
  );
}

export function AppLayout() {
  const { customer, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const { wishlistCount } = useWishlist();
  const { pathname } = useLocation();

  // Reset scroll to top cleanly on every route change
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col text-ink-primary">
      {/* Keyboard-Accessible Skip Navigation Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand-cobalt focus:px-5 focus:py-2.5 focus:font-[var(--font-display)] focus:text-sm focus:font-semibold focus:text-white focus:shadow-xl focus:outline-2 focus:outline-offset-2 focus:outline-brand-cyan"
      >
        Skip to main content
      </a>

      <ScrollBackdrop />
      <CustomCursor />
      <Navbar
        cartCount={totalItems}
        wishlistCount={wishlistCount}
        isAuthenticated={isAuthenticated}
        customer={customer}
        userName={customer?.fullName || ''}
        onLogout={logout}
      />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex-1 focus:outline-none">
        {/* Suspense scoped inside AppLayout so Navbar/Footer stay mounted and old route content clears cleanly */}
        <Suspense key={pathname} fallback={<PageTransitionFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

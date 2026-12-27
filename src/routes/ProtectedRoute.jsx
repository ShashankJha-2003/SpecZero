import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';

/**
 * Frontend route guard for customer-only pages (/account, /profile, /orders).
 * Preserves the customer's intended destination across login redirects.
 *
 * SECURITY NOTE: Frontend route protection improves UX only and is NOT an
 * authorization boundary. All protected REST endpoints must independently
 * verify authentication and resource ownership on the backend.
 */
export function ProtectedRoute({ children }) {
  const { isAuthenticated, authLoading, sessionExpiredNotice } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="container-ironspec flex min-h-[55vh] items-center justify-center py-16">
        <LoadingSpinner centered label="Verifying session..." />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        replace
        state={{
          from: {
            pathname: location.pathname,
            search: location.search,
          },
          expired: sessionExpiredNotice,
        }}
      />
    );
  }

  return children;
}

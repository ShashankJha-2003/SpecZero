import { Navigate, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { useAuth } from '@/hooks/useAuth';
import { LoadingSpinner } from '@/components/feedback/LoadingSpinner';

const AUTH_ONLY_PATHS = new Set([ROUTES.LOGIN, ROUTES.REGISTER]);

/**
 * Redirects already-authenticated customers away from Login / Register screens
 * back to their preserved destination or /account.
 */
export function GuestRoute({ children }) {
  const { isAuthenticated, authLoading } = useAuth();
  const location = useLocation();

  if (authLoading) {
    return (
      <div className="container-ironspec flex min-h-[55vh] items-center justify-center py-16">
        <LoadingSpinner centered label="Checking account status..." />
      </div>
    );
  }

  if (isAuthenticated) {
    const from = location.state?.from;
    const targetPath =
      from?.pathname && !AUTH_ONLY_PATHS.has(from.pathname)
        ? `${from.pathname}${from.search || ''}`
        : ROUTES.ACCOUNT;

    return <Navigate to={targetPath} replace />;
  }

  return children;
}

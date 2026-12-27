import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/common/Button';

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <section className="container-ironspec flex flex-col items-center py-24 text-center">
      <div className="glass-card max-w-xl rounded-[var(--radius-card)] p-8 sm:p-10">
        <p className="font-mono text-sm font-bold uppercase tracking-widest text-brand-cyan">
          ERROR 404
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">Page not found</h1>
        <p className="mt-3 text-base text-ink-secondary">
          No route matches <span className="font-mono text-white">{pathname}</span>.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link to={ROUTES.HOME}>
            <Button variant="primary" size="md">
              Back to Home
            </Button>
          </Link>
          <Link to={ROUTES.PRODUCTS}>
            <Button variant="outline" size="md">
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

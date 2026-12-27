import { Link, useLocation } from 'react-router-dom';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/common/Button';
import { useReversibleButtonPair } from '@/hooks/useReversibleButtonPair';

export function NotFoundPage() {
  const { pathname } = useLocation();
  const ctaPair = useReversibleButtonPair('notfound-cta', 'first');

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
        <div
          {...ctaPair.groupProps}
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          <Link to={ROUTES.HOME} onClick={() => ctaPair.commitSelection('first')}>
            <Button
              variant={ctaPair.getVariant('first', 'outline')}
              size="md"
              {...ctaPair.getInteractionProps('first')}
            >
              Back to Home
            </Button>
          </Link>
          <Link to={ROUTES.PRODUCTS} onClick={() => ctaPair.commitSelection('second')}>
            <Button
              variant={ctaPair.getVariant('second', 'outline')}
              size="md"
              {...ctaPair.getInteractionProps('second')}
            >
              Browse Products
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

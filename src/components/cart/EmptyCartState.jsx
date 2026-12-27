import { useNavigate } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingCart, Sparkles } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';

export function EmptyCartState({ wishlistCount = 0 }) {
  const navigate = useNavigate();

  return (
    <Reveal variant="scale-in">
      <div className="glass-card relative mx-auto flex max-w-2xl flex-col items-center overflow-hidden rounded-[var(--radius-card-lg)] px-6 py-14 text-center sm:px-12 sm:py-18">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(52,120,255,0.28),rgba(120,70,232,0.16)_50%,transparent_72%)]"
        />

        {/* Futuristic Glowing Cart Visual */}
        <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-brand-cobalt-border/70 bg-gradient-to-br from-[#162759] via-[#1b184a] to-[#0b1328] shadow-[0_0_40px_-8px_rgba(52,120,255,0.65)]">
          <ShoppingCart className="h-11 w-11 text-brand-cyan" aria-hidden="true" />
          <span
            aria-hidden="true"
            className="absolute -right-2 -top-2 inline-flex h-8 w-8 items-center justify-center rounded-full border border-brand-violet-border bg-gradient-to-br from-[#3478ff] to-[#7846e8] text-white shadow-lg"
          >
            <Sparkles className="h-4 w-4" />
          </span>
        </div>

        <p className="mt-6 font-mono text-xs font-bold uppercase tracking-[0.16em] text-brand-cyan">
          Shopping Cart · 0 Items
        </p>

        <h1 className="mt-2.5 font-[var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Your Cart is Waiting for Something Good!
        </h1>

        <p className="text-body-copy mt-3.5 max-w-lg text-ink-secondary">
          Explore quality-inspected refurbished laptops, desktop workstations, crisp IPS
          monitors, GPUs, and memory upgrades graded transparently in INR.
        </p>

        <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
          <Button
            variant="primary"
            size="lg"
            magnetic
            rightIcon={<ArrowRight className="h-5 w-5" />}
            onClick={() => navigate(ROUTES.PRODUCTS)}
          >
            Explore Products
          </Button>

          {wishlistCount > 0 ? (
            <Button
              variant="outline"
              size="lg"
              leftIcon={<Heart className="h-5 w-5 text-status-error" />}
              onClick={() => navigate(ROUTES.WISHLIST)}
            >
              View Saved Wishlist ({wishlistCount})
            </Button>
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Receipt,
  ShieldCheck,
} from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Reveal } from '@/components/common/Reveal';
import { cn } from '@/utils/cn';

export function OrderSummaryCard({
  pricing,
  hasBlockingIssues = false,
  blockingMessage = '',
  className = '',
}) {
  const navigate = useNavigate();

  const {
    subtotal = 0,
    discount = 0,
    shipping = 0,
    tax = 0,
    taxRate = 0,
    grandTotal = 0,
    eligibleQuantity = 0,
    isShippingConfigured = false,
    isTaxConfigured = false,
    isPlaceholderEstimate = true,
  } = pricing || {};

  return (
    <Reveal variant="scale-in" className={className}>
      <aside
        aria-labelledby="order-summary-heading"
        className="glass-card rounded-[var(--radius-card-lg)] border-brand-cobalt-border/50 p-6 sm:p-7"
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan">
              <Receipt className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.15em] text-brand-cyan">
                Price Breakdown
              </p>
              <h2
                id="order-summary-heading"
                className="font-[var(--font-display)] text-2xl font-bold text-white"
              >
                Order Summary
              </h2>
            </div>
          </div>
          <span className="rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.05] px-2.5 py-1 font-mono text-xs font-bold text-slate-200 tabular-nums">
            {eligibleQuantity} {eligibleQuantity === 1 ? 'unit' : 'units'}
          </span>
        </div>

        {/* Dynamic INR Calculations */}
        <dl className="mt-5 space-y-3.5 text-[15px] sm:text-[16px] tabular-nums">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-secondary">Subtotal</dt>
            <dd className="font-mono font-semibold text-white">
              {formatCurrency(subtotal)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-secondary">Discount</dt>
            <dd
              className={cn(
                'font-mono font-semibold',
                discount > 0 ? 'text-status-success' : 'text-ink-muted'
              )}
            >
              {discount > 0 ? `-${formatCurrency(discount)}` : formatCurrency(0)}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-secondary">Shipping Charges</dt>
            <dd className="text-right font-mono font-semibold text-slate-200">
              {isShippingConfigured ? (
                formatCurrency(shipping)
              ) : (
                <span className="text-xs font-normal text-ink-muted">
                  {formatCurrency(0)} · At checkout
                </span>
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3">
            <dt className="text-ink-secondary">
              Applicable Taxes{isTaxConfigured ? ` (${taxRate}%)` : ''}
            </dt>
            <dd className="text-right font-mono font-semibold text-slate-200">
              {isTaxConfigured ? (
                formatCurrency(tax)
              ) : (
                <span className="text-xs font-normal text-ink-muted">
                  {formatCurrency(0)} · At checkout
                </span>
              )}
            </dd>
          </div>

          <div className="border-t border-white/15 pt-4">
            <div className="flex items-baseline justify-between gap-3">
              <dt className="font-[var(--font-display)] text-lg font-bold text-white">
                Grand Total
              </dt>
              <dd
                key={grandTotal}
                className="font-[var(--font-display)] text-2xl font-extrabold text-brand-cyan sm:text-3xl"
              >
                {formatCurrency(grandTotal)}
              </dd>
            </div>
          </div>
        </dl>

        {/* Blocking Stock/Availability Warning */}
        {hasBlockingIssues ? (
          <div
            role="alert"
            className="mt-5 flex items-start gap-2.5 rounded-[var(--radius-control)] border border-status-warning-border bg-status-warning-bg px-3.5 py-3 text-xs leading-relaxed text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-status-warning" aria-hidden="true" />
            <span>
              {blockingMessage ||
                'Please resolve unavailable or over-stock items in your cart before proceeding to checkout.'}
            </span>
          </div>
        ) : null}

        {/* Checkout CTA */}
        <div className="mt-6 space-y-3">
          <Button
            variant="primary"
            size="lg"
            magnetic
            fullWidth
            disabled={hasBlockingIssues || eligibleQuantity <= 0}
            rightIcon={<ArrowRight className="h-5 w-5" />}
            onClick={() => navigate(ROUTES.CHECKOUT)}
          >
            Proceed to Checkout
          </Button>

          <Link
            to={ROUTES.PRODUCTS}
            className="inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-control)] border border-white/16 bg-white/[0.04] font-[var(--font-display)] text-sm font-semibold text-slate-200 transition-colors hover:border-brand-cobalt hover:bg-white/[0.08] hover:text-white"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Shipping & Tax Estimate Note */}
        {isPlaceholderEstimate ? (
          <p className="mt-5 rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-3.5 text-xs leading-relaxed text-ink-muted">
            Final shipping charges and applicable taxes are confirmed during checkout based on
            your delivery address.
          </p>
        ) : null}

        <div className="mt-4 flex items-center gap-2 text-xs text-ink-muted">
          <ShieldCheck className="h-4 w-4 shrink-0 text-status-success" aria-hidden="true" />
          <span>Every refurbished unit is individually stock-checked prior to dispatch.</span>
        </div>
      </aside>
    </Reveal>
  );
}

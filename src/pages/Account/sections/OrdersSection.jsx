import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Package } from 'lucide-react';
import { ROUTES } from '@/constants/routes';
import { formatCurrency } from '@/utils/formatters';
import { ConditionBadge } from '@/components/product/ConditionBadge';
import { Modal } from '@/components/feedback/Modal';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/feedback/EmptyState';
import { cn } from '@/utils/cn';

const STATUS_BADGE = {
  success: 'border-status-success-border bg-status-success-bg text-status-success',
  info: 'border-brand-cobalt-border bg-brand-cobalt-soft text-brand-cyan',
  warning: 'border-status-warning-border bg-status-warning-bg text-status-warning',
};

function formatDate(iso) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso || '—';
  }
}

export function OrdersSection({ orders = [] }) {
  const [selectedOrder, setSelectedOrder] = useState(null);

  return (
    <section className="glass-card rounded-[var(--radius-card-lg)] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 pb-5">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-brand-cyan">
            Purchase History
          </p>
          <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
            My Orders
          </h2>
        </div>

        <span className="rounded-[var(--radius-badge)] border border-white/15 bg-white/[0.04] px-3 py-1 font-mono text-xs text-ink-muted">
          {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
        </span>
      </div>

      {orders.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={Package}
            title="No orders placed yet"
            description="Once you purchase refurbished laptops, desktops, or components, your order history and tracking status will appear here."
          />
          <div className="mt-4 text-center">
            <Link
              to={ROUTES.PRODUCTS}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-cyan hover:text-white"
            >
              <span>Explore Hardware Catalogue</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-[var(--radius-card)] border border-white/12 bg-white/[0.03] p-5 transition-colors hover:border-brand-cobalt/55"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-base font-bold text-white">
                      Order #{order.orderNumber}
                    </span>
                    <span
                      className={cn(
                        'rounded-[var(--radius-badge)] border px-2.5 py-0.5 font-mono text-xs font-bold',
                        STATUS_BADGE[order.statusTone] || STATUS_BADGE.info
                      )}
                    >
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-ink-muted">
                    Placed on {formatDate(order.date)} · {order.items?.length || 0}{' '}
                    {order.items?.length === 1 ? 'item' : 'items'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <div className="text-right tabular-nums">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Order Total
                    </p>
                    <p className="font-[var(--font-display)] text-xl font-bold text-brand-cyan">
                      {formatCurrency(order.total)}
                    </p>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    leftIcon={<Eye className="h-4 w-4" />}
                    onClick={() => setSelectedOrder(order)}
                  >
                    View Order Details
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Order Details Modal */}
      <Modal
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder ? `Order #${selectedOrder.orderNumber}` : 'Order Details'}
        description={
          selectedOrder
            ? `Placed on ${formatDate(selectedOrder.date)} · Status: ${selectedOrder.status}`
            : ''
        }
        footer={
          <Button variant="primary" size="sm" onClick={() => setSelectedOrder(null)}>
            Close
          </Button>
        }
      >
        {selectedOrder ? (
          <div className="space-y-4">
            <ul className="space-y-3">
              {selectedOrder.items?.map((item) => (
                <li
                  key={`${selectedOrder.id}-${item.productId}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] border border-white/10 bg-white/[0.03] p-3.5"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <Link
                      to={`/products/${item.productId}`}
                      onClick={() => setSelectedOrder(null)}
                      className="block text-sm font-semibold text-white hover:text-brand-cyan"
                    >
                      {item.name}
                    </Link>
                    <div className="flex items-center gap-2">
                      <ConditionBadge condition={item.condition} size="sm" />
                      <span className="font-mono text-xs text-ink-muted">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-bold text-brand-cyan tabular-nums">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-white/12 pt-4">
              <span className="text-sm text-ink-secondary">
                Destination: <strong className="text-white">{selectedOrder.shippingCity}</strong>
              </span>
              <span className="font-[var(--font-display)] text-lg font-bold text-white tabular-nums">
                Total: {formatCurrency(selectedOrder.total)}
              </span>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}

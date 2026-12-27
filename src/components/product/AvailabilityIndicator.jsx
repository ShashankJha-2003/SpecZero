import { AlertCircle, Check, Clock, XCircle } from 'lucide-react';
import { AVAILABILITY_STATES } from '@/constants/conditions';
import { cn } from '@/utils/cn';

export function AvailabilityIndicator({
  status = AVAILABILITY_STATES.AVAILABLE,
  stock = 1,
  showCount = true,
  className = '',
}) {
  const numericStock = Math.max(0, Number(stock) || 0);
  const resolvedState =
    status === AVAILABILITY_STATES.RESERVED
      ? AVAILABILITY_STATES.RESERVED
      : status === AVAILABILITY_STATES.SOLD || numericStock === 0
        ? AVAILABILITY_STATES.SOLD
        : status === AVAILABILITY_STATES.LOW_STOCK || numericStock <= 2
          ? AVAILABILITY_STATES.LOW_STOCK
          : AVAILABILITY_STATES.AVAILABLE;

  const config = {
    [AVAILABILITY_STATES.AVAILABLE]: {
      icon: Check,
      text: showCount ? `In Stock (${numericStock})` : 'In Stock',
      classes: 'text-status-success',
    },
    [AVAILABILITY_STATES.LOW_STOCK]: {
      icon: AlertCircle,
      text:
        numericStock === 1
          ? 'Only 1 unit left'
          : showCount
            ? `Low Stock (${numericStock} left)`
            : 'Low Stock',
      classes: 'text-status-warning',
    },
    [AVAILABILITY_STATES.RESERVED]: {
      icon: Clock,
      text: 'Reserved',
      classes: 'text-violet-300',
    },
    [AVAILABILITY_STATES.SOLD]: {
      icon: XCircle,
      text: 'Sold Out',
      classes: 'text-status-error',
    },
  }[resolvedState];

  const Icon = config.icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums sm:text-[13px]',
        config.classes,
        className
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{config.text}</span>
    </span>
  );
}

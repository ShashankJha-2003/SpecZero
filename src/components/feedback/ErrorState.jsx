import { AlertTriangle, RotateCw } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/cn';

export function ErrorState({
  title = 'Unable to load data',
  message = 'Something went wrong while communicating with the server. Please try again.',
  errorCode = '',
  onRetry = null,
  retryLabel = 'Try Again',
  variant = 'card',
  className = '',
}) {
  if (variant === 'inline') {
    return (
      <div
        role="alert"
        className={cn(
          'flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-control)] border border-status-error-border bg-status-error-bg px-4 py-3 text-sm text-status-error',
          className
        )}
      >
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <div>
            <p className="font-semibold text-white">{title}</p>
            {message ? <p className="mt-0.5 text-xs text-rose-200">{message}</p> : null}
          </div>
        </div>
        {onRetry ? (
          <Button variant="outline" size="sm" onClick={onRetry}>
            {retryLabel}
          </Button>
        ) : null}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className={cn(
        'glass-card flex flex-col items-center justify-center rounded-[var(--radius-card)] border-status-error-border/60 px-6 py-10 text-center',
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-card)] bg-status-error-bg text-status-error">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-ink-secondary">{message}</p>
      {errorCode ? (
        <p className="mt-2 font-mono text-xs text-ink-muted">Reference: {errorCode}</p>
      ) : null}
      {onRetry ? (
        <div className="mt-5">
          <Button
            variant="secondary"
            size="sm"
            leftIcon={<RotateCw className="h-3.5 w-3.5" />}
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}

import { useEffect, useId, useRef } from 'react';
import { X } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { cn } from '@/utils/cn';

const SIZE_CLASSES = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  size = 'md',
  footer = null,
  closeOnBackdrop = true,
  children,
}) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move keyboard focus into modal for screen-reader & Tab accessibility
    dialogRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
    >
      <div
        className="fixed inset-0 bg-[#040710]/80 backdrop-blur-sm transition-opacity duration-150"
        onClick={closeOnBackdrop ? onClose : undefined}
        aria-hidden="true"
      />

      <div
        ref={dialogRef}
        tabIndex={-1}
        className={cn(
          'glass-card relative z-10 flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[var(--radius-modal)] shadow-[var(--shadow-modal)] focus:outline-none',
          SIZE_CLASSES[size] || SIZE_CLASSES.md
        )}
      >
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle px-6 py-4">
          <div>
            {title ? (
              <h3 id={titleId} className="text-lg font-bold text-white">
                {title}
              </h3>
            ) : null}
            {description ? (
              <p id={descId} className="mt-1 text-xs text-ink-muted">
                {description}
              </p>
            ) : null}
          </div>
          <IconButton
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </IconButton>
        </div>

        <div className="overflow-y-auto px-6 py-5 text-sm text-ink-secondary">{children}</div>

        {footer ? (
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-border-subtle bg-white/[0.02] px-6 py-4">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}

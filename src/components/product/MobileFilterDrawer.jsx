import { useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { FilterSidebar } from './FilterSidebar';

export function MobileFilterDrawer({
  isOpen = false,
  onClose,
  appliedState,
  categories = [],
  availableBrands = [],
  onApply,
  onClearAll,
}) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose?.();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleApplyAndClose = (draft) => {
    onApply?.(draft);
    onClose?.();
  };

  const handleClearAndClose = () => {
    onClearAll?.();
    onClose?.();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Filter hardware products"
      className="fixed inset-0 z-50 flex lg:hidden"
    >
      {/* Dimmed Backdrop */}
      <button
        type="button"
        aria-label="Close filter drawer"
        onClick={onClose}
        className="fixed inset-0 bg-[#050914]/75 backdrop-blur-sm cursor-pointer"
      />

      {/* Slide-in Glass Navy Panel */}
      <div className="relative z-10 flex h-full w-full max-w-[360px] flex-col border-r border-brand-violet-border/50 bg-[#0b1328]/96 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between border-b border-white/12 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <SlidersHorizontal className="h-5 w-5 text-brand-cyan" aria-hidden="true" />
            <h2 className="font-[var(--font-display)] text-lg font-bold text-white">
              Filter Products
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-white/15 bg-white/[0.06] text-ink-secondary transition-colors hover:border-brand-cobalt hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          <FilterSidebar
            appliedState={appliedState}
            categories={categories}
            availableBrands={availableBrands}
            onApply={handleApplyAndClose}
            onClearAll={handleClearAndClose}
            isDrawer
          />
        </div>
      </div>
    </div>
  );
}

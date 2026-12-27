import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ConditionBadge } from './ConditionBadge';
import { cn } from '@/utils/cn';

export function ProductImageGallery({
  images = [],
  productName = 'Product',
  condition = '',
  imageFit = 'cover',
  className = '',
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxZoomed, setLightboxZoomed] = useState(false);

  // Reset gallery cleanly when switching products
  const firstImageKey = images[0]?.id || images[0]?.src || '';
  useEffect(() => {
    setActiveIndex(0);
    setIsZoomed(false);
    setLightboxOpen(false);
    setLightboxZoomed(false);
  }, [firstImageKey]);

  const safeIndex = activeIndex < images.length ? activeIndex : 0;
  const current = images[safeIndex] || null;
  const hasMultiple = images.length > 1;

  const goPrev = useCallback(() => {
    if (!hasMultiple) return;
    setIsZoomed(false);
    setLightboxZoomed(false);
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  const goNext = useCallback(() => {
    if (!hasMultiple) return;
    setIsZoomed(false);
    setLightboxZoomed(false);
    setActiveIndex((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  // Keyboard navigation & scroll lock when full-screen lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      else if (event.key === 'ArrowLeft') goPrev();
      else if (event.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  const handleMouseMove = (event) => {
    if (!isZoomed) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setZoomOrigin({ x, y });
  };

  if (!current) {
    return (
      <div
        className={cn(
          'glass-card flex aspect-[4/3] items-center justify-center rounded-[var(--radius-card-lg)] p-8 text-center text-ink-muted',
          className
        )}
      >
        No product photography available for this listing.
      </div>
    );
  }

  const baseScale = current.previewScale || 1;
  const effectiveScale = isZoomed ? Math.max(2, baseScale * 1.65) : baseScale;
  const isCutoutView = !current.isDetailCrop && imageFit === 'contain';
  const fitClass = isCutoutView
    ? 'hardware-cutout-float object-contain p-8 sm:p-10'
    : 'object-cover';

  return (
    <div className={cn('space-y-4', className)}>
      {/* Main Interactive Showcase Stage */}
      <div className="glass-card relative overflow-hidden rounded-[var(--radius-card-lg)] border-brand-cobalt-border/45">
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setIsZoomed(false)}
          onClick={() => setIsZoomed((prev) => !prev)}
          role="button"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              setIsZoomed((prev) => !prev);
            } else if (event.key === 'ArrowLeft') {
              goPrev();
            } else if (event.key === 'ArrowRight') {
              goNext();
            }
          }}
          aria-label={
            isZoomed
              ? `Zoom out on ${current.alt}`
              : `Click to zoom in on ${current.alt}`
          }
          className={cn(
            'relative aspect-[4/3] w-full overflow-hidden select-none',
            isCutoutView ? 'hardware-studio-stage' : 'bg-[#070b18]',
            isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
          )}
        >
          <img
            key={current.id || current.src}
            src={current.src}
            alt={current.alt || productName}
            className={cn(
              'h-full w-full transition-[transform,opacity] duration-500 ease-[var(--ease-apple)]',
              fitClass
            )}
            style={{
              objectPosition: current.objectPosition || 'center center',
              transform: `scale(${effectiveScale})`,
              transformOrigin: isZoomed
                ? `${zoomOrigin.x}% ${zoomOrigin.y}%`
                : current.objectPosition || 'center center',
            }}
          />

          {/* Top-Left Condition Badge */}
          {condition ? (
            <div
              className="pointer-events-none absolute left-4 top-4 z-10"
              onClick={(e) => e.stopPropagation()}
            >
              <ConditionBadge condition={condition} size="md" showGradeCode />
            </div>
          ) : null}

          {/* Top-Right Zoom & Fullscreen Controls */}
          <div
            className="absolute right-4 top-4 z-10 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIsZoomed((prev) => !prev)}
              aria-label={isZoomed ? 'Zoom out' : 'Zoom in'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/20 bg-[#080d1b]/82 text-white backdrop-blur-md transition-all hover:border-brand-cyan hover:bg-brand-cobalt/35 cursor-pointer"
            >
              {isZoomed ? (
                <ZoomOut className="h-4.5 w-4.5 text-brand-cyan" aria-hidden="true" />
              ) : (
                <ZoomIn className="h-4.5 w-4.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen image preview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/20 bg-[#080d1b]/82 text-white backdrop-blur-md transition-all hover:border-brand-cyan hover:bg-brand-cobalt/35 cursor-pointer"
            >
              <Maximize2 className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Prev / Next Navigation Arrows */}
          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous product image"
                className="absolute left-3.5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#080d1b]/82 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-cyan hover:bg-brand-cobalt cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next product image"
                className="absolute right-3.5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#080d1b]/82 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:border-brand-cyan hover:bg-brand-cobalt cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          ) : null}

          {/* Bottom Caption & Counter Strip */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-3 bg-gradient-to-t from-[#050812]/95 via-[#050812]/60 to-transparent px-4 pb-3.5 pt-10">
            <span className="rounded-[var(--radius-badge)] border border-white/15 bg-[#080d1b]/80 px-2.5 py-1 font-mono text-xs font-bold text-brand-cyan backdrop-blur-md">
              {current.label || `View ${safeIndex + 1}`}
            </span>
            <span className="rounded-[var(--radius-badge)] border border-white/15 bg-[#080d1b]/80 px-2.5 py-1 font-mono text-xs font-bold text-white backdrop-blur-md tabular-nums">
              {safeIndex + 1} / {images.length}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Thumbnails Strip */}
      {hasMultiple ? (
        <div
          role="tablist"
          aria-label="Product image thumbnails"
          className="grid grid-cols-3 gap-3 sm:grid-cols-4"
        >
          {images.map((item, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={item.id || `${item.src}-${index}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Select ${item.label || `image ${index + 1}`}`}
                onClick={() => {
                  setIsZoomed(false);
                  setActiveIndex(index);
                }}
                className={cn(
                  'group relative aspect-[4/3] overflow-hidden rounded-[var(--radius-control)] border transition-all duration-200 cursor-pointer',
                  !item.isDetailCrop && imageFit === 'contain'
                    ? 'hardware-studio-stage'
                    : 'bg-[#070b18]',
                  active
                    ? 'border-brand-cyan ring-2 ring-brand-cobalt/60 shadow-[0_0_20px_-6px_rgba(39,215,255,0.7)]'
                    : 'border-white/15 opacity-75 hover:opacity-100 hover:border-brand-cobalt/70'
                )}
              >
                <img
                  src={item.src}
                  alt={item.alt || `${productName} thumbnail ${index + 1}`}
                  loading="lazy"
                  className={cn(
                    'h-full w-full transition-transform duration-300 ease-[var(--ease-apple)] group-hover:scale-105',
                    item.isDetailCrop || imageFit === 'cover'
                      ? 'object-cover'
                      : 'hardware-cutout-float object-contain p-2'
                  )}
                  style={{
                    objectPosition: item.objectPosition || 'center center',
                    transform:
                      item.previewScale && item.previewScale > 1
                        ? `scale(${item.previewScale})`
                        : undefined,
                  }}
                />
                <span className="absolute inset-x-0 bottom-0 truncate bg-[#050812]/80 px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-200">
                  {item.label || `View ${index + 1}`}
                </span>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Full-Screen Lightbox Preview Modal */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-screen preview of ${productName}`}
          className="fixed inset-0 z-50 flex flex-col bg-[#040712]/94 backdrop-blur-xl"
        >
          {/* Lightbox Top Bar */}
          <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-4 sm:px-8">
            <div className="min-w-0">
              <p className="truncate font-[var(--font-display)] text-lg font-bold text-white">
                {productName}
              </p>
              <p className="font-mono text-xs text-brand-cyan">
                {current.label || `View ${safeIndex + 1}`} · {safeIndex + 1} of {images.length}
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setLightboxZoomed((z) => !z)}
                aria-label={lightboxZoomed ? 'Reset zoom' : 'Zoom image'}
                className="inline-flex h-10 items-center gap-2 rounded-[var(--radius-control)] border border-white/20 bg-white/[0.06] px-3.5 text-xs font-semibold text-white transition-colors hover:border-brand-cyan cursor-pointer"
              >
                {lightboxZoomed ? (
                  <>
                    <ZoomOut className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    <span className="hidden sm:inline">Reset Zoom</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="h-4 w-4 text-brand-cyan" aria-hidden="true" />
                    <span className="hidden sm:inline">Zoom 1.6×</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close full-screen preview"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border border-white/20 bg-white/[0.06] text-white transition-colors hover:border-status-error hover:text-status-error cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Lightbox Center Stage */}
          <div className="relative flex flex-1 items-center justify-center overflow-hidden p-4 sm:p-10">
            {hasMultiple ? (
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b1328]/90 text-white transition-all hover:border-brand-cyan hover:bg-brand-cobalt cursor-pointer sm:left-8"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            ) : null}

            <div
              className={cn(
                'max-h-full max-w-5xl overflow-hidden rounded-[var(--radius-card-lg)] border border-white/15 shadow-2xl',
                isCutoutView ? 'hardware-studio-stage p-8 sm:p-12' : 'bg-[#070b18]'
              )}
            >
              <img
                src={current.src}
                alt={current.alt || productName}
                onClick={() => setLightboxZoomed((z) => !z)}
                className={cn(
                  'max-h-[70vh] w-auto object-contain transition-transform duration-500 ease-[var(--ease-apple)]',
                  isCutoutView && 'hardware-cutout-float',
                  lightboxZoomed ? 'cursor-zoom-out scale-150' : 'cursor-zoom-in'
                )}
                style={{
                  objectPosition: current.objectPosition || 'center center',
                }}
              />
            </div>

            {hasMultiple ? (
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-[#0b1328]/90 text-white transition-all hover:border-brand-cyan hover:bg-brand-cobalt cursor-pointer sm:right-8"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {/* Lightbox Bottom Thumbnail Bar */}
          {hasMultiple ? (
            <div className="flex items-center justify-center gap-3 border-t border-white/12 px-5 py-4">
              {images.map((item, index) => (
                <button
                  key={item.id || `lb-${index}`}
                  type="button"
                  onClick={() => {
                    setLightboxZoomed(false);
                    setActiveIndex(index);
                  }}
                  className={cn(
                    'h-14 w-20 overflow-hidden rounded-[var(--radius-control)] border bg-[#070b18] transition-all cursor-pointer',
                    index === safeIndex
                      ? 'border-brand-cyan ring-2 ring-brand-cobalt'
                      : 'border-white/15 opacity-60 hover:opacity-100'
                  )}
                >
                  <img
                    src={item.src}
                    alt={item.label || `Thumbnail ${index + 1}`}
                    className="h-full w-full object-cover"
                    style={{ objectPosition: item.objectPosition || 'center center' }}
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

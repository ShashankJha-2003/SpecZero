import { useState } from 'react';
import { Monitor } from 'lucide-react';
import {
  getFloatPhaseClass,
  resolveFloatingStageConfig,
} from '@/utils/floatingStageConfig';
import { cn } from '@/utils/cn';

const ASPECT_CLASSES = {
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '16:10': 'aspect-[16/10]',
};

export function ProductImageContainer({
  src = '',
  alt = 'Hardware product',
  category = '',
  itemId = '',
  aspectRatio = '4:3',
  imageFit = 'cover',
  topLeft = null,
  topRight = null,
  bottomLeft = null,
  interactive = true,
  className = '',
}) {
  const [imageError, setImageError] = useState(false);
  const isContain = imageFit === 'contain';
  const stage = resolveFloatingStageConfig(category);
  const floatPhaseClass = getFloatPhaseClass(itemId || alt);

  return (
    <div
      className={cn(
        'relative z-10 w-full overflow-visible select-none',
        ASPECT_CLASSES[aspectRatio] || ASPECT_CLASSES['4:3'],
        className
      )}
    >
      {/* Ambient Category-Specific Studio Lighting (Rest + Hover Intensification) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-2 transition-opacity duration-500 ease-[var(--ease-apple)] group-hover:opacity-0"
        style={{ background: stage.spotlightRest }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-5 -inset-y-3 opacity-0 transition-opacity duration-500 ease-[var(--ease-apple)] group-hover:opacity-100"
        style={{ background: stage.spotlightHover }}
      />

      {/* Floating Ground Shadow for Physical Depth */}
      <div
        aria-hidden="true"
        className={cn(
          'floating-floor-shadow pointer-events-none absolute bottom-1 left-1/2 h-5 -translate-x-1/2 rounded-full opacity-90',
          stage.shadowWidthClass
        )}
      />

      {/* Hardware Visual Rig */}
      {src && !imageError ? (
        <div
          className={cn(
            'floating-hardware-rig relative z-[2] flex h-full w-full items-center justify-center px-3 pt-7 pb-5 sm:px-4 sm:pt-8 sm:pb-6',
            floatPhaseClass
          )}
          style={{ '--float-dur': stage.driftDuration }}
        >
          {isContain ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setImageError(true)}
              className={cn(
                'floating-cutout-img object-contain will-change-transform',
                stage.cutoutSizeClass,
                interactive && stage.poseClass
              )}
            />
          ) : stage.isDisplayPanel ? (
            <div
              className={cn(
                'floating-display-slab relative overflow-hidden will-change-transform',
                stage.photoFrameClass,
                interactive && stage.poseClass
              )}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08090b]/40 via-transparent to-white/[0.06]"
              />
            </div>
          ) : (
            <div
              className={cn(
                'relative flex items-center justify-center overflow-hidden will-change-transform transition-transform duration-500 ease-[var(--ease-apple)]',
                stage.photoFrameClass,
                interactive && stage.poseClass
              )}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setImageError(true)}
                className="floating-photo-feathered h-full w-full object-cover object-center"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-[2] flex h-full w-full flex-col items-center justify-center gap-2 text-ink-muted">
          <Monitor className="h-10 w-10 opacity-45" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider opacity-70">
            No Preview
          </span>
        </div>
      )}

      {/* Floating Condition & Action Overlays */}
      {topLeft ? (
        <div className="absolute left-1 top-1 z-20 flex flex-wrap items-center gap-1.5 sm:left-1.5 sm:top-1.5">
          {topLeft}
        </div>
      ) : null}

      {topRight ? (
        <div className="absolute right-1 top-1 z-20 sm:right-1.5 sm:top-1.5">{topRight}</div>
      ) : null}

      {bottomLeft ? (
        <div className="absolute bottom-3 left-1.5 z-20">{bottomLeft}</div>
      ) : null}
    </div>
  );
}

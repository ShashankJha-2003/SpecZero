import { useState } from 'react';
import { CategoryIcon } from './CategoryIcon';
import {
  getFloatPhaseClass,
  resolveFloatingStageConfig,
} from '@/utils/floatingStageConfig';
import { cn } from '@/utils/cn';

export function CategoryImage({
  src = '',
  alt = 'Category',
  slug = '',
  iconKey = 'laptop',
  isCutout = false,
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const stage = resolveFloatingStageConfig(slug, iconKey);
  const floatPhaseClass = getFloatPhaseClass(slug || alt);

  return (
    <div
      className={cn(
        'relative z-10 aspect-[16/10] w-full overflow-visible select-none',
        className
      )}
    >
      {/* Ambient Category Studio Spotlight */}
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

      {/* Floating Ground Shadow */}
      <div
        aria-hidden="true"
        className={cn(
          'floating-floor-shadow pointer-events-none absolute bottom-1 left-1/2 h-4.5 -translate-x-1/2 rounded-full opacity-90',
          stage.shadowWidthClass
        )}
      />

      {src && !failed ? (
        <div
          className={cn(
            'floating-hardware-rig relative z-[2] flex h-full w-full items-center justify-center px-3 py-3 sm:px-4',
            floatPhaseClass
          )}
          style={{ '--float-dur': stage.driftDuration }}
        >
          {isCutout ? (
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setFailed(true)}
              className={cn(
                'floating-cutout-img object-contain will-change-transform',
                stage.cutoutSizeClass,
                stage.poseClass
              )}
            />
          ) : stage.isDisplayPanel ? (
            <div
              className={cn(
                'floating-display-slab relative overflow-hidden will-change-transform',
                stage.photoFrameClass,
                stage.poseClass
              )}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setFailed(true)}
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
                stage.poseClass
              )}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setFailed(true)}
                className="floating-photo-feathered h-full w-full object-cover object-center"
              />
            </div>
          )}
        </div>
      ) : (
        <div className="relative z-[2] flex h-full w-full items-center justify-center">
          <CategoryIcon iconKey={iconKey} size="lg" variant="navy" />
        </div>
      )}
    </div>
  );
}

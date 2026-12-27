import { useState } from 'react';
import { Monitor } from 'lucide-react';
import { cn } from '@/utils/cn';

const ASPECT_CLASSES = {
  '4:3': 'aspect-[4/3]',
  '1:1': 'aspect-square',
  '16:10': 'aspect-[16/10]',
};

export function ProductImageContainer({
  src = '',
  alt = 'Hardware product',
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

  return (
    <div
      className={cn(
        'relative w-full overflow-hidden border-b border-white/10 select-none',
        isContain ? 'hardware-studio-stage p-5 sm:p-6' : 'bg-[#070b18]',
        ASPECT_CLASSES[aspectRatio] || ASPECT_CLASSES['4:3'],
        className
      )}
    >
      {src && !imageError ? (
        isContain ? (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setImageError(true)}
              className={cn(
                'hardware-cutout-float max-h-full max-w-full object-contain transition-transform duration-500 ease-[var(--ease-apple)]',
                interactive && 'group-hover:-translate-y-1.5 group-hover:scale-[1.08]'
              )}
            />
          </div>
        ) : (
          <>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setImageError(true)}
              className={cn(
                'h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-apple)]',
                interactive && 'group-hover:scale-[1.07]'
              )}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0b1328]/88 to-transparent"
            />
          </>
        )
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#0a1022] text-ink-muted">
          <Monitor className="h-10 w-10 opacity-45" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-wider opacity-70">
            No Preview
          </span>
        </div>
      )}

      {topLeft ? (
        <div className="absolute left-3.5 top-3.5 z-10 flex flex-wrap items-center gap-1.5">
          {topLeft}
        </div>
      ) : null}

      {topRight ? <div className="absolute right-3.5 top-3.5 z-10">{topRight}</div> : null}

      {bottomLeft ? <div className="absolute bottom-3.5 left-3.5 z-10">{bottomLeft}</div> : null}
    </div>
  );
}

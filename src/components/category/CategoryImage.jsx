import { useState } from 'react';
import { CategoryIcon } from './CategoryIcon';
import { cn } from '@/utils/cn';

export function CategoryImage({
  src = '',
  alt = 'Category',
  iconKey = 'laptop',
  isCutout = false,
  className = '',
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden border-b border-white/10',
        isCutout ? 'hardware-studio-stage flex items-center justify-center p-5' : 'bg-[#070b18]',
        className
      )}
    >
      {src && !failed ? (
        isCutout ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
            className="hardware-cutout-float max-h-full max-w-full object-contain transition-transform duration-500 ease-[var(--ease-apple)] group-hover:-translate-y-1.5 group-hover:scale-[1.09]"
          />
        ) : (
          <>
            <img
              src={src}
              alt={alt}
              loading="lazy"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-apple)] group-hover:scale-[1.07]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0b1328]/90 to-transparent"
            />
          </>
        )
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <CategoryIcon iconKey={iconKey} size="lg" variant="navy" />
        </div>
      )}
    </div>
  );
}

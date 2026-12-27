import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import { useTilt3D } from '@/hooks/useTilt3D';
import { CategoryIcon } from './CategoryIcon';
import { CategoryImage } from './CategoryImage';
import { cn } from '@/utils/cn';

export function CategoryCard({
  category,
  variant = 'icon',
  to = '',
  className = '',
}) {
  const { name, slug, iconKey, image, isCutout = false, itemCount, startingPrice, description } =
    category;
  const href = to || `/products?category=${encodeURIComponent(slug || '')}`;
  const tiltRef = useTilt3D({ maxTilt: 3.8, liftPx: 5, disabled: variant === 'icon' });

  if (variant === 'featured') {
    return (
      <Link
        ref={tiltRef}
        to={href}
        className={cn(
          'floating-showcase group relative flex h-full flex-col overflow-visible',
          className
        )}
      >
        <CategoryImage
          src={image}
          alt={name}
          slug={slug}
          iconKey={iconKey}
          isCutout={isCutout}
          className="aspect-[16/10]"
        />
        <div aria-hidden="true" className="floating-horizon relative z-10 my-1 w-full" />
        <div className="relative z-10 flex flex-1 flex-col px-2 pt-3 pb-1 transition-transform duration-300 ease-[var(--ease-apple)] group-hover:-translate-y-0.5">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#20c5e8]">
            Flagship Category · {itemCount} Units
          </span>
          <h3 className="text-subheading mt-2 font-bold text-[#e8ecf4] transition-colors group-hover:text-[#3984ff]">
            {name}
          </h3>
          {description ? (
            <p className="mt-2 max-w-md text-base leading-relaxed text-[#b8c0cc]">
              {description}
            </p>
          ) : null}
          <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-3.5">
            {startingPrice ? (
              <span className="font-mono text-base font-bold text-[#20c5e8] tabular-nums">
                Starting {formatCurrency(startingPrice)}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-[#f5f6fa] group-hover:text-[#3984ff] transition-colors">
              <span>Explore</span>
              <ArrowRight
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'image') {
    return (
      <Link
        ref={tiltRef}
        to={href}
        className={cn(
          'floating-showcase group relative flex h-full flex-col overflow-visible',
          className
        )}
      >
        <CategoryImage
          src={image}
          alt={name}
          slug={slug}
          iconKey={iconKey}
          isCutout={isCutout}
          className="aspect-[16/10]"
        />

        <div aria-hidden="true" className="floating-horizon relative z-10 my-1 w-full" />

        <div className="relative z-10 flex flex-1 flex-col px-1.5 pt-3.5 pb-1 transition-transform duration-300 ease-[var(--ease-apple)] group-hover:-translate-y-0.5 sm:px-2">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-[21px] font-bold leading-snug text-[#e8ecf4] transition-colors group-hover:text-[#3984ff] xl:text-[23px]">
              {name}
            </h3>
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#303744] bg-[#151923]/85 text-[#b8c0cc] transition-all duration-200 group-hover:border-[#3984ff]/80 group-hover:bg-[#3984ff] group-hover:text-white">
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
          {description ? (
            <p className="mb-4 mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-secondary xl:text-[16px]">
              {description}
            </p>
          ) : null}
          <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-3.5 text-sm tabular-nums">
            {typeof itemCount === 'number' ? (
              <span className="font-mono text-[13.5px] text-ink-muted">{itemCount} units</span>
            ) : null}
            {startingPrice ? (
              <span className="font-mono text-[14.5px] font-bold text-[#20c5e8]">
                From {formatCurrency(startingPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Link
        ref={tiltRef}
        to={href}
        className={cn(
          'floating-showcase group relative flex h-full flex-col items-center gap-4 overflow-visible sm:flex-row',
          className
        )}
      >
        <div className="w-full shrink-0 sm:w-44 lg:w-48">
          <CategoryImage
            src={image}
            alt={name}
            slug={slug}
            iconKey={iconKey}
            isCutout={isCutout}
            className="aspect-[16/10]"
          />
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-between px-1 py-2 transition-transform duration-300 ease-[var(--ease-apple)] group-hover:-translate-y-0.5">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-display text-xl font-bold text-[#e8ecf4] transition-colors group-hover:text-[#3984ff]">
                {name}
              </h3>
              <ArrowRight
                className="mt-1 h-4.5 w-4.5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#3984ff]"
                aria-hidden="true"
              />
            </div>
            {description ? (
              <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-secondary">
                {description}
              </p>
            ) : null}
          </div>

          <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.08] pt-3 text-sm tabular-nums">
            {typeof itemCount === 'number' ? (
              <span className="font-mono text-[13px] text-ink-muted">{itemCount} units</span>
            ) : null}
            {startingPrice ? (
              <span className="font-mono text-sm font-bold text-[#20c5e8]">
                From {formatCurrency(startingPrice)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={href}
      className={cn(
        'floating-showcase group flex items-center gap-4 border-b border-white/[0.08] px-2 py-4 transition-colors hover:border-[#3984ff]/45',
        className
      )}
    >
      <CategoryIcon iconKey={iconKey} size="lg" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-display text-lg font-bold text-[#e8ecf4] transition-colors group-hover:text-[#3984ff]">
          {name}
        </h3>
        {description ? (
          <p className="mt-0.5 line-clamp-1 text-sm text-ink-secondary">{description}</p>
        ) : null}
        <div className="mt-1.5 flex items-center gap-2 text-xs text-ink-muted tabular-nums">
          {typeof itemCount === 'number' ? <span className="font-mono">{itemCount} units</span> : null}
          {startingPrice ? (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono font-bold text-[#20c5e8]">
                From {formatCurrency(startingPrice)}
              </span>
            </>
          ) : null}
        </div>
      </div>
      <ArrowRight
        className="h-5 w-5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-[#3984ff]"
        aria-hidden="true"
      />
    </Link>
  );
}

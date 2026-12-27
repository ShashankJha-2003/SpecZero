import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatCurrency } from '@/utils/formatters';
import { CategoryIcon } from './CategoryIcon';
import { CategoryImage } from './CategoryImage';
import { cn } from '@/utils/cn';

export function CategoryCard({
  category,
  variant = 'icon',
  to = '',
  className = '',
}) {
  const { name, slug, iconKey, image, isCutout = false, itemCount, startingPrice, description } = category;
  const href = to || `/products?category=${encodeURIComponent(slug || '')}`;

  if (variant === 'featured') {
    return (
      <Link
        to={href}
        className={cn(
          'glass-card glass-card-hover group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-[var(--radius-card)]',
          className
        )}
      >
        {image ? (
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 ease-[var(--ease-sport)] group-hover:scale-[1.06]"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050914] via-[#091229]/75 to-[#091229]/15"
        />

        <div className="relative z-10 p-6 sm:p-8">
          <span className="inline-flex rounded-[var(--radius-badge)] border border-brand-cobalt-border bg-[#080d1b]/80 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-brand-cyan backdrop-blur-md">
            Flagship Category · {itemCount} Units
          </span>
          <h3 className="text-subheading mt-3.5 font-bold text-white transition-colors group-hover:text-brand-cyan">
            {name}
          </h3>
          {description ? (
            <p className="mt-2.5 max-w-md text-base leading-relaxed text-slate-200">
              {description}
            </p>
          ) : null}
          <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
            {startingPrice ? (
              <span className="font-mono text-base font-bold text-brand-cyan tabular-nums">
                Starting {formatCurrency(startingPrice)}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-2 text-[15px] font-semibold text-white">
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
        to={href}
        className={cn(
          'glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)]',
          className
        )}
      >
        <CategoryImage
          src={image}
          alt={name}
          iconKey={iconKey}
          isCutout={isCutout}
          className="aspect-[16/10]"
        />
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-[var(--font-display)] text-[22px] font-bold leading-snug text-white transition-colors group-hover:text-brand-cyan xl:text-[24px]">
              {name}
            </h3>
            <span className="inline-flex h-9.5 w-9.5 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-slate-200 transition-all duration-200 group-hover:border-brand-cobalt group-hover:bg-brand-cobalt group-hover:text-white">
              <ArrowRight
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
          {description ? (
            <p className="mb-5 mt-2.5 line-clamp-2 text-[16px] leading-relaxed text-ink-secondary xl:text-[17px]">
              {description}
            </p>
          ) : null}
          <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-4 text-sm tabular-nums">
            {typeof itemCount === 'number' ? (
              <span className="font-mono text-[14px] text-ink-muted">{itemCount} units</span>
            ) : null}
            {startingPrice ? (
              <span className="font-mono text-[15px] font-bold text-brand-cyan">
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
        to={href}
        className={cn(
          'glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] sm:flex-row',
          className
        )}
      >
        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#070b18] sm:aspect-auto sm:w-44 sm:border-b-0 sm:border-r lg:w-48">
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.07]"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <CategoryIcon iconKey={iconKey} size="lg" variant="navy" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-[var(--font-display)] text-xl font-bold text-white transition-colors group-hover:text-brand-cyan">
                {name}
              </h3>
              <ArrowRight
                className="mt-1 h-4.5 w-4.5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-brand-cyan"
                aria-hidden="true"
              />
            </div>
            {description ? (
              <p className="mt-2 line-clamp-2 text-[15px] leading-relaxed text-ink-secondary">
                {description}
              </p>
            ) : null}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5 text-sm tabular-nums">
            {typeof itemCount === 'number' ? (
              <span className="font-mono text-[13px] text-ink-muted">{itemCount} units</span>
            ) : null}
            {startingPrice ? (
              <span className="font-mono text-sm font-bold text-brand-cyan">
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
        'glass-card glass-card-hover group flex items-center gap-4 rounded-[var(--radius-card)] p-5',
        className
      )}
    >
      <CategoryIcon iconKey={iconKey} size="lg" />
      <div className="min-w-0 flex-1">
        <h3 className="truncate font-[var(--font-display)] text-lg font-bold text-white transition-colors group-hover:text-brand-cyan">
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
              <span className="font-mono font-bold text-brand-cyan">
                From {formatCurrency(startingPrice)}
              </span>
            </>
          ) : null}
        </div>
      </div>
      <ArrowRight
        className="h-5 w-5 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-1.5 group-hover:text-brand-cyan"
        aria-hidden="true"
      />
    </Link>
  );
}

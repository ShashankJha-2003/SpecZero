import { cn } from '@/utils/cn';

export function SectionHeading({
  titleId,
  eyebrow = '',
  title,
  highlight = '',
  description,
  action,
  align = 'left',
  className = '',
}) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:gap-6',
        isCentered
          ? 'items-center text-center'
          : 'sm:flex-row sm:items-end sm:justify-between',
        className
      )}
    >
      <div className={cn('max-w-3xl', isCentered && 'flex flex-col items-center')}>
        {eyebrow ? (
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#20c5e8]">
            {eyebrow}
          </p>
        ) : null}
        {title ? (
          <h2
            id={titleId}
            className={cn(
              'text-section-heading font-bold text-[#e8ecf4]',
              eyebrow ? 'mt-2' : ''
            )}
          >
            {title}{' '}
            {highlight ? <span className="text-gradient-sport">{highlight}</span> : null}
          </h2>
        ) : null}
        {description ? (
          <p
            className={cn(
              'text-body-lead mt-3.5 max-w-2xl font-normal text-[#b8c0cc]',
              isCentered && 'mx-auto'
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

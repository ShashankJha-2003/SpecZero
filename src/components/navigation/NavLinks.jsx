import { useCallback, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PRIMARY_NAV_LINKS, ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

function isRouteActive(pathname, target) {
  if (target === ROUTES.HOME) return pathname === ROUTES.HOME;
  return pathname === target || pathname.startsWith(`${target}/`);
}

export function NavLinks({
  links = PRIMARY_NAV_LINKS,
  orientation = 'horizontal',
  onLinkClick,
  className = '',
}) {
  const isVertical = orientation === 'vertical';
  const { pathname } = useLocation();
  const rawId = useId();
  const gooFilterId = `ironspec-goo-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const navRef = useRef(null);
  const linkRefs = useRef([]);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [bubble, setBubble] = useState({ left: 0, width: 0, visible: false });

  const activeIndex = useMemo(
    () => links.findIndex((item) => isRouteActive(pathname, item.to)),
    [links, pathname]
  );

  const targetIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  const measureBubble = useCallback(() => {
    if (isVertical) return;
    const container = navRef.current;
    if (!container || container.offsetWidth === 0) return;
    const targetEl = targetIndex >= 0 ? linkRefs.current[targetIndex] : null;
    if (!targetEl) {
      setBubble((prev) => (prev.visible ? { ...prev, visible: false } : prev));
      return;
    }

    setBubble({
      left: targetEl.offsetLeft,
      width: targetEl.offsetWidth,
      visible: true,
    });
  }, [targetIndex, isVertical]);

  useLayoutEffect(() => {
    if (isVertical) return undefined;
    measureBubble();

    const container = navRef.current;
    let resizeObserver;
    if (container && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureBubble);
      resizeObserver.observe(container);
    }

    let cancelled = false;
    const handleFontsLoaded = () => {
      if (!cancelled) measureBubble();
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(handleFontsLoaded);
    }
    document.fonts?.addEventListener?.('loadingdone', handleFontsLoaded);

    window.addEventListener('resize', measureBubble);
    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', handleFontsLoaded);
      window.removeEventListener('resize', measureBubble);
    };
  }, [measureBubble, isVertical]);

  const handleNavBlur = (event) => {
    if (!navRef.current?.contains(event.relatedTarget)) {
      setHoveredIndex(null);
    }
  };

  if (isVertical) {
    return (
      <nav aria-label="Mobile navigation" className={cn('flex flex-col gap-1.5', className)}>
        {links.map((item) => {
          const active = isRouteActive(pathname, item.to);
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROUTES.HOME}
              onClick={onLinkClick}
              className={cn(
                'group relative flex items-center justify-between rounded-full px-4.5 py-3 font-sans text-[18px] font-semibold tracking-[0.01em] transition-all duration-200 ease-[var(--ease-apple)]',
                active
                  ? 'border border-[#3984ff]/55 bg-[#2457d6]/22 text-white shadow-[0_0_18px_-6px_rgba(57,132,255,0.35)]'
                  : 'text-[#c5cbd5] hover:bg-white/[0.06] hover:pl-5.5 hover:text-white'
              )}
            >
              <span>{item.label}</span>
              {active ? (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#3984ff] shadow-[0_0_8px_rgba(57,132,255,0.85)]"
                />
              ) : null}
            </NavLink>
          );
        })}
      </nav>
    );
  }

  const bubbleTransform = `translate3d(${bubble.left}px, 0, 0)`;

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      onMouseLeave={() => setHoveredIndex(null)}
      onBlur={handleNavBlur}
      className={cn(
        'nav-bubble-dock relative flex items-center gap-0.5 rounded-full border border-[#303744] bg-[#10131a]/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_12px_30px_-14px_rgba(0,0,0,0.9)] backdrop-blur-xl xl:gap-0.5',
        className
      )}
    >
      {/* Hidden SVG Gooey Metaball Filter — fuses leading, mid & trailing bubbles into one unbreakable liquid stream */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <filter
            id={gooFilterId}
            x="-10%"
            y="-40%"
            width="120%"
            height="180%"
            colorInterpolationFilters="sRGB"
          >
            <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"
              result="goo"
            />
          </filter>
        </defs>
      </svg>

      {/* Unbreakable Gooey Blue Liquid Layer (3 staggered droplets merge seamlessly while sliding) */}
      <div
        aria-hidden="true"
        className="nav-goo-layer pointer-events-none absolute inset-0 overflow-visible rounded-full"
        style={{
          opacity: bubble.visible ? 1 : 0,
          filter: `url(#${gooFilterId})`,
        }}
      >
        {/* Trailing surface-tension droplet */}
        <span
          className="nav-bubble-trail absolute bottom-1 left-0 top-1 rounded-full"
          style={{
            transform: bubbleTransform,
            width: `${bubble.width}px`,
          }}
        />
        {/* Mid liquid bridge droplet */}
        <span
          className="nav-bubble-mid absolute bottom-1 left-0 top-1 rounded-full"
          style={{
            transform: bubbleTransform,
            width: `${bubble.width}px`,
          }}
        />
        {/* Leading elastic blue bubble */}
        <span
          className="nav-bubble-lead absolute bottom-1 left-0 top-1 rounded-full"
          style={{
            transform: bubbleTransform,
            width: `${bubble.width}px`,
          }}
        />
      </div>

      {/* Crisp Specular Liquid-Glass Shell on Top of Gooey Core */}
      <span
        aria-hidden="true"
        className="nav-bubble-glass pointer-events-none absolute bottom-1 left-0 top-1 z-[5] rounded-full"
        style={{
          transform: bubbleTransform,
          width: `${bubble.width}px`,
          opacity: bubble.visible ? 1 : 0,
        }}
      />

      {links.map((item, index) => {
        const active = index === activeIndex;
        const isBubbleTarget = index === targetIndex;
        const isHoveringOther = hoveredIndex !== null && hoveredIndex !== index;
        return (
          <NavLink
            key={item.to}
            ref={(el) => {
              linkRefs.current[index] = el;
            }}
            to={item.to}
            end={item.to === ROUTES.HOME}
            onClick={onLinkClick}
            onMouseEnter={() => setHoveredIndex(index)}
            onFocus={() => setHoveredIndex(index)}
            data-active={active ? 'true' : 'false'}
            className={cn(
              'nav-kinetic-link relative z-10 inline-flex items-center justify-center rounded-full border border-transparent px-3 py-1.5 font-sans text-[13.5px] font-semibold tracking-[0.012em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20c5e8] xl:px-3.5 xl:py-1.5 xl:text-[14px] 2xl:px-4 2xl:py-2 2xl:text-[14.5px]',
              isBubbleTarget
                ? 'text-white [text-shadow:0_1px_10px_rgba(57,132,255,0.35)]'
                : active && isHoveringOther
                  ? 'border-[#3984ff]/45 bg-[#2457d6]/20 text-white'
                  : 'text-[#c5cbd5] hover:text-white'
            )}
          >
            <span className="nav-kinetic-slot">
              <span className="nav-kinetic-primary">{item.label}</span>
              <span aria-hidden="true" className="nav-kinetic-clone">
                {item.label}
              </span>
            </span>

            {/* Persistent Active Page Underline Indicator — clearly distinguishes Active from Hover */}
            {active ? (
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute bottom-[3px] left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#3984ff] via-[#20c5e8] to-[#3984ff] shadow-[0_0_8px_rgba(57,132,255,0.75)] transition-all duration-250',
                  isHoveringOther ? 'w-6 opacity-100' : 'w-4.5 opacity-90'
                )}
              />
            ) : null}
          </NavLink>
        );
      })}
    </nav>
  );
}

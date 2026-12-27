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
                'group relative flex items-center justify-between rounded-full px-4.5 py-3 font-[var(--font-display)] text-[18px] tracking-[0.01em] transition-all duration-200 ease-[var(--ease-apple)]',
                active
                  ? 'border border-sky-300/45 bg-gradient-to-r from-[#2563eb]/45 via-[#3478ff]/40 to-[#27d7ff]/30 font-semibold text-white shadow-[0_0_22px_-6px_rgba(52,120,255,0.7)]'
                  : 'font-medium text-ink-secondary hover:bg-brand-cobalt/15 hover:pl-5.5 hover:text-white'
              )}
            >
              <span>{item.label}</span>
              {active ? (
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-brand-cyan shadow-[0_0_8px_#27d7ff]"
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
        'nav-bubble-dock relative flex items-center gap-0.5 rounded-full border border-white/[0.1] bg-[#0a132c]/72 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_12px_30px_-14px_rgba(3,6,18,0.85)] backdrop-blur-xl xl:gap-0.5',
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
              'nav-kinetic-link relative z-10 inline-flex items-center justify-center rounded-full px-2.5 py-1.5 font-[var(--font-display)] text-[13.5px] tracking-[0.015em] whitespace-nowrap transition-all duration-200 xl:px-3 xl:py-2 xl:text-[14.5px] 2xl:px-3.5 2xl:text-[15px]',
              isBubbleTarget
                ? 'font-semibold text-white [text-shadow:0_1px_12px_rgba(39,215,255,0.55)]'
                : active && isHoveringOther
                  ? 'border border-brand-cyan/45 bg-brand-cobalt/22 font-semibold text-white'
                  : 'font-medium text-slate-200 hover:text-white'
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
                  'pointer-events-none absolute bottom-1 left-1/2 h-[2.5px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#60a5fa] via-[#27d7ff] to-[#a78bfa] shadow-[0_0_10px_rgba(39,215,255,0.9)] transition-all duration-250',
                  isHoveringOther ? 'w-7 opacity-100' : 'w-5 opacity-85'
                )}
              />
            ) : null}
          </NavLink>
        );
      })}
    </nav>
  );
}

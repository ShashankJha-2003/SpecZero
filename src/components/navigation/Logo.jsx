import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import specZeroLogoVideo from '@/assets/videos/speczero-logo.mp4';
import specZeroLogoPoster from '@/assets/images/speczero-logo-poster.webp';
import { BRAND } from '@/constants/brand';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/utils/cn';

const BADGE_SIZES = {
  sm: 'h-8.5 w-8.5 sm:h-9.5 sm:w-9.5',
  md: 'h-9 w-9 sm:h-10.5 sm:w-10.5 xl:h-11.5 xl:w-11.5 2xl:h-13 2xl:w-13',
  lg: 'h-16 w-16 sm:h-20 sm:w-20',
};

const WORDMARK_SIZES = {
  sm: 'text-[17px] sm:text-[18px]',
  md: 'text-[17.5px] sm:text-[19px] xl:text-[20.5px] 2xl:text-[23px]',
  lg: 'text-[28px] sm:text-[34px]',
};

export function Logo({
  variant = 'full',
  theme = 'dark',
  size = 'md',
  showTagline = false,
  animate = true,
  animationKey = 0,
  asLink = true,
  className = '',
}) {
  const isLight = theme === 'light';
  const isMarkOnly = variant === 'mark';
  const videoRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (!animate) return;
    const videoEl = videoRef.current;
    if (!videoEl) return;

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    if (prefersReduced) {
      videoEl.pause();
      return;
    }

    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setVideoReady(false);
      });
    }
  }, [animate, animationKey]);

  const content = (
    <span
      className={cn(
        'group/logo inline-flex shrink-0 items-center gap-2.5 select-none',
        isLight && 'rounded-[var(--radius-control)] bg-[#080d1b] px-3 py-1.5 shadow-sm',
        className
      )}
    >
      <span
        key={animate ? `logo-anim-${animationKey}` : 'logo-static'}
        className={cn(
          'relative inline-flex shrink-0 items-center justify-center overflow-hidden transition-transform duration-300 ease-[var(--ease-sport)] group-hover/logo:scale-[1.06]',
          BADGE_SIZES[size] || BADGE_SIZES.md
        )}
      >
        <span
          className={cn(
            'relative flex h-full w-full items-center justify-center',
            animate && 'animate-logo-fade-in'
          )}
        >
          {/* Crisp fallback poster stays visible whenever autoplay is paused or loading */}
          <img
            src={specZeroLogoPoster}
            alt=""
            aria-hidden="true"
            decoding="async"
            className={cn(
              'logo-emblem-vivid pointer-events-none block h-full w-full max-w-none shrink-0 scale-[1.18] object-cover object-center mix-blend-screen',
              animate && videoReady && 'opacity-0'
            )}
          />
          {animate ? (
            <video
              ref={videoRef}
              src={specZeroLogoVideo}
              poster={specZeroLogoPoster}
              autoPlay
              muted
              playsInline
              preload="auto"
              onPlaying={() => setVideoReady(true)}
              aria-hidden="true"
              className={cn(
                'logo-emblem-vivid pointer-events-none absolute inset-0 block h-full w-full max-w-none shrink-0 scale-[1.18] object-cover object-center mix-blend-screen',
                !videoReady && 'opacity-0'
              )}
            />
          ) : null}
        </span>

        {animate ? (
          <>
            <span aria-hidden="true" className="logo-scanline-bar" />
            <span aria-hidden="true" className="logo-sweep-beam" />
            <span aria-hidden="true" className="logo-energy-trace" />
          </>
        ) : null}
      </span>

      {!isMarkOnly ? (
        <span
          className={cn(
            'shrink-0 font-[var(--font-display)] font-extrabold leading-none tracking-[-0.03em] whitespace-nowrap transition-[filter] duration-300 group-hover/logo:drop-shadow-[0_0_16px_rgba(39,215,255,0.65)]',
            WORDMARK_SIZES[size] || WORDMARK_SIZES.md,
            animate && 'animate-logo-fade-in'
          )}
        >
          <span className="text-white">{BRAND.wordmarkPrimary}</span>
          {BRAND.wordmarkAccent ? (
            <span className="bg-gradient-to-r from-[#58b0ff] via-[#3fe7ff] to-[#b592ff] bg-clip-text text-transparent">
              {BRAND.wordmarkAccent}
            </span>
          ) : null}
        </span>
      ) : null}

      {showTagline && !isMarkOnly ? (
        <span className="hidden border-l border-white/15 pl-3 font-mono text-[11px] uppercase tracking-wider text-ink-muted sm:inline-block">
          {BRAND.tagline}
        </span>
      ) : null}
    </span>
  );

  if (!asLink) return content;

  return (
    <Link
      to={ROUTES.HOME}
      aria-label={`${BRAND.name} Home`}
      className="inline-flex shrink-0 items-center rounded-[var(--radius-control)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-cyan"
    >
      {content}
    </Link>
  );
}

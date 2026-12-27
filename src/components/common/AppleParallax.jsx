import { useScrollProgress } from '@/hooks/useScrollProgress';
import { cn } from '@/utils/cn';

/**
 * Apple-style scroll-linked motion container.
 * Uses GPU-composited CSS variables (`--scroll-p` / `--scroll-enter`) for silky
 * 60/120fps continuous parallax, directional slide-in, and scale choreography
 * with zero React re-renders.
 */
export function AppleParallax({
  children,
  shiftY = -28,
  shiftX = 0,
  rotateDeg = 0,
  scaleRange = 0,
  className = '',
  style = {},
}) {
  const ref = useScrollProgress();

  return (
    <div
      ref={ref}
      className={cn('apple-scroll-layer', className)}
      style={{
        '--ap-y': `${shiftY}px`,
        '--ap-x': `${shiftX}px`,
        '--ap-rot': `${rotateDeg}deg`,
        '--ap-scale': String(scaleRange),
        ...style,
      }}
    >
      {children}
    </div>
  );
}

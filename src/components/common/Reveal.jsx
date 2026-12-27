import { useInView } from '@/hooks/useInView';
import { cn } from '@/utils/cn';

const VARIANT_CLASS = {
  'fade-up': 'reveal-fade-up',
  'scale-in': 'reveal-scale-in',
  'slide-left': 'reveal-slide-left',
  'slide-right': 'reveal-slide-right',
  'apple-showcase': 'reveal-apple-showcase',
  'apple-rail': 'reveal-apple-rail',
};

export function Reveal({
  children,
  variant = 'fade-up',
  delayMs = 0,
  threshold = 0.1,
  once = false,
  className = '',
}) {
  const { ref, inView } = useInView({ threshold, once });

  return (
    <div
      ref={ref}
      style={inView && delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={cn(
        'reveal-transition',
        VARIANT_CLASS[variant] || VARIANT_CLASS['fade-up'],
        inView && 'reveal-visible',
        className
      )}
    >
      {children}
    </div>
  );
}

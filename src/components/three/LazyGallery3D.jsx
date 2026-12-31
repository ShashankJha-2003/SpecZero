import { useEffect, useRef, useState } from 'react';
import { cn } from '@/utils/cn';

let cachedGalleryComponent = null;
let galleryImportPromise = null;

function loadCircularGalleryModule() {
  if (cachedGalleryComponent) {
    return Promise.resolve(cachedGalleryComponent);
  }
  if (!galleryImportPromise) {
    galleryImportPromise = import('@/components/three/CircularProductGallery3D').then((mod) => {
      cachedGalleryComponent = mod.default;
      return cachedGalleryComponent;
    });
  }
  return galleryImportPromise;
}

/**
 * Exact reserved heights matching CircularProductGallery3D stage + caption + controls
 * so deferring the Three.js chunk produces 0px Cumulative Layout Shift (CLS).
 */
const RESERVED_HEIGHT_CLASSES = {
  categories: 'min-h-[488px] sm:min-h-[580px] lg:min-h-[644px] xl:min-h-[679px]',
  featured: 'min-h-[498px] sm:min-h-[590px] lg:min-h-[654px] xl:min-h-[689px]',
  recent: 'min-h-[477px] sm:min-h-[564px] lg:min-h-[624px] xl:min-h-[654px]',
};

/**
 * Cold-open-friendly viewport gate for 3D WebGL galleries:
 * - On initial open at y = 0, keeps the ~628KB Three.js vendor chunk completely off
 *   the critical path so First Paint, Hero LCP, and Hero entrance animations run unblocked.
 * - Uses a module-cached dynamic import (no React.Suspense multi-instance stall) that loads
 *   deterministically as each gallery approaches the viewport.
 */
export function LazyGallery3D({ fallback = null, variant = 'featured', ...galleryProps }) {
  const gateRef = useRef(null);
  const [shouldLoadChunk, setShouldLoadChunk] = useState(false);
  const [GalleryComponent, setGalleryComponent] = useState(() => cachedGalleryComponent);

  useEffect(() => {
    if (shouldLoadChunk) return undefined;
    const node = gateRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShouldLoadChunk(true);
      return undefined;
    }

    const vh = window.innerHeight || 900;
    const initialRect = node.getBoundingClientRect();
    if (initialRect.top < vh && initialRect.bottom > 0) {
      setShouldLoadChunk(true);
      return undefined;
    }

    let observer = null;
    let armed = false;

    const armPrewarmObserver = () => {
      if (armed) return;
      armed = true;
      window.removeEventListener('scroll', armPrewarmObserver);

      const rect = node.getBoundingClientRect();
      if (rect.top < (window.innerHeight || 900) + 180 && rect.bottom > -180) {
        setShouldLoadChunk(true);
        return;
      }

      observer = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setShouldLoadChunk(true);
            observer?.disconnect();
          }
        },
        { rootMargin: '180px 0px' }
      );
      observer.observe(node);
    };

    window.addEventListener('scroll', armPrewarmObserver, { passive: true });
    const idleTimer = window.setTimeout(armPrewarmObserver, 2200);

    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('scroll', armPrewarmObserver);
      observer?.disconnect();
    };
  }, [shouldLoadChunk]);

  useEffect(() => {
    if (!shouldLoadChunk || GalleryComponent) return undefined;
    let active = true;
    loadCircularGalleryModule().then((Comp) => {
      if (active) setGalleryComponent(() => Comp);
    });
    return () => {
      active = false;
    };
  }, [shouldLoadChunk, GalleryComponent]);

  const isReady = shouldLoadChunk && Boolean(GalleryComponent);

  return (
    <div
      ref={gateRef}
      className={cn(
        !isReady && (RESERVED_HEIGHT_CLASSES[variant] || RESERVED_HEIGHT_CLASSES.featured)
      )}
    >
      {isReady ? (
        <GalleryComponent variant={variant} eagerWebGL {...galleryProps} />
      ) : (
        fallback
      )}
    </div>
  );
}

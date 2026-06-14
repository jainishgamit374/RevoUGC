import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  wrapperClassName?: string;
  lowQualitySrc?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  rootMargin?: string;
}

function toWebp(path: string) {
  return path.replace(/\.(png|jpe?g)$/i, '.webp');
}

const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==';

const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  width,
  height,
  className,
  wrapperClassName,
  lowQualitySrc,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  sizes = '(max-width: 768px) 100vw, 50vw',
  rootMargin = '200px',
}: OptimizedImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(loading === 'eager');
  const [isLoaded, setIsLoaded] = useState(false);
  const { isIntersecting } = useIntersectionObserver(containerRef, {
    threshold: 0.1,
    rootMargin,
  });

  useEffect(() => {
    if (loading === 'eager' || isIntersecting) {
      setShouldLoad(true);
    }
  }, [isIntersecting, loading]);

  const webpSrc = useMemo(() => toWebp(src), [src]);
  const placeholderSrc = lowQualitySrc || TRANSPARENT_PIXEL;

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden ${wrapperClassName || ''}`}
      style={{ aspectRatio: `${width}/${height}` }}
    >
      {!isLoaded && (
        <img
          src={placeholderSrc}
          alt=""
          aria-hidden="true"
          width={width}
          height={height}
          className="absolute inset-0 h-full w-full object-cover scale-105 blur-xl"
        />
      )}

      <picture>
        {shouldLoad && <source srcSet={webpSrc} type="image/webp" sizes={sizes} />}
        <img
          src={shouldLoad ? src : TRANSPARENT_PIXEL}
          alt={alt}
          width={width}
          height={height}
          className={`${className || ''} h-full w-full object-cover transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          onLoad={() => setIsLoaded(true)}
        />
      </picture>
    </div>
  );
});

export default OptimizedImage;

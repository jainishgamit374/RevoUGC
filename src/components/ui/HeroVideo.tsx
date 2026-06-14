import { memo } from 'react';
import { useIsMobile } from '@/hooks/use-mobile';

interface HeroVideoProps {
  webmSrc: string;
  mp4Src: string;
  poster: string;
  posterAlt?: string;
  className?: string;
  width?: number;
  height?: number;
}

/**
 * Background hero video optimized for Core Web Vitals.
 * - Mobile and reduced-motion users get a poster image only
 * - Desktop gets WebM first and MP4 fallback
 * - preload="none" prevents eager network cost before paint
 */
const HeroVideo = memo(function HeroVideo({
  webmSrc,
  mp4Src,
  poster,
  posterAlt = 'Hero video poster',
  className = '',
  width = 1920,
  height = 1080,
}: HeroVideoProps) {
  const isMobile = useIsMobile();
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  if (isMobile || prefersReducedMotion) {
    return (
      <img
        src={poster}
        alt={posterAlt}
        width={width}
        height={height}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className={className}
      />
    );
  }

  return (
    <video
      className={className}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      width={width}
      height={height}
      aria-label={posterAlt}
    >
      <source src={webmSrc} type="video/webm" />
      <source src={mp4Src} type="video/mp4" />
    </video>
  );
});

export default HeroVideo;

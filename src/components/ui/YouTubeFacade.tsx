import { memo, useState } from 'react';

interface YouTubeFacadeProps {
  videoId: string;
  title: string;
  className?: string;
  width?: number;
  height?: number;
}

/**
 * YouTube facade pattern:
 * renders only a thumbnail first and loads iframe on user interaction.
 * This avoids heavy YouTube JS on initial page load.
 */
const YouTubeFacade = memo(function YouTubeFacade({
  videoId,
  title,
  className = '',
  width = 1280,
  height = 720,
}: YouTubeFacadeProps) {
  const [isActivated, setIsActivated] = useState(false);
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`;

  if (isActivated) {
    return (
      <div className={`relative overflow-hidden rounded-2xl ${className}`} style={{ aspectRatio: `${width}/${height}` }}>
        <iframe
          src={embedUrl}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsActivated(true)}
      className={`group relative block overflow-hidden rounded-2xl ${className}`}
      style={{ aspectRatio: `${width}/${height}` }}
      aria-label={`Play ${title}`}
    >
      <img
        src={thumbnail}
        alt={`${title} thumbnail`}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-black/35 transition-colors group-hover:bg-black/45" aria-hidden="true" />
      <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-black shadow-xl">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true">
          <path d="M8 5v14l11-7z" />
        </svg>
      </span>
    </button>
  );
});

export default YouTubeFacade;

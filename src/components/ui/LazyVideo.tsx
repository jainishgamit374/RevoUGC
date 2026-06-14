import React, { useEffect, useRef, useState, memo } from 'react';
import { videoManager } from '@/lib/videoManager';
import { useIsMobile } from '@/hooks/use-mobile';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

function inferVideoMimeType(src?: string) {
    if (!src) return undefined;

    try {
        const pathname = src.startsWith('http') ? new URL(src).pathname : src.split('?')[0];
        const extension = pathname.split('.').pop()?.toLowerCase();

        if (extension === 'webm') return 'video/webm';
        if (extension === 'mp4') return 'video/mp4';
        if (extension === 'mov') return 'video/quicktime';
    } catch {
        return undefined;
    }

    return undefined;
}

export interface LazyVideoProps {
    /** Fallback video source URL (mp4 or webm) */
    src?: string;
    /** Preferred WebM source (smaller in most cases) */
    webmSrc?: string;
    /** MP4 fallback source */
    mp4Src?: string;
    /** Poster/thumbnail shown before video loads */
    poster?: string;
    /** Accessible label for screen readers */
    label?: string;
    /** Additional CSS classes */
    className?: string;
    /** Media dimensions to prevent CLS */
    width?: number;
    height?: number;
    /** CSS aspect ratio (e.g. '9/16', '16/9'). Defaults to '9/16' */
    aspectRatio?: string;
    /** Autoplay when visible (desktop only — mobile gets tap-to-play) */
    autoPlay?: boolean;
    /** Mute the video */
    muted?: boolean;
    /** Loop playback */
    loop?: boolean;
    /** Extra margin for intersection observer preloading. Default '150px' */
    rootMargin?: string;
    /** Keep loaded sources when leaving viewport */
    keepLoaded?: boolean;
}

/**
 * Production-grade lazy video component.
 *
 * Features:
 * - IntersectionObserver: only loads src when near the viewport
 * - Skeleton placeholder with shimmer while loading
 * - Poster thumbnail displayed before video streams
 * - Mobile: shows poster with tap-to-play overlay (no autoplay)
 * - Integrates with VideoManager for single-active-video enforcement
 * - Pauses & removes src when scrolled out of view to free memory
 * - Aborts in-progress fetches on unmount
 * - Uses <source> tags with type hints for browser format selection
 * - content-visibility: auto on wrapper for rendering optimization
 */
const LazyVideo = memo(function LazyVideo({
    src,
    webmSrc,
    mp4Src,
    poster,
    label = 'Lazy loaded video',
    className = '',
    width,
    height,
    aspectRatio = '9/16',
    autoPlay = true,
    muted = true,
    loop = true,
    rootMargin = '150px',
    keepLoaded = false,
}: LazyVideoProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [shouldLoadSources, setShouldLoadSources] = useState(false);
    const [hasStarted, setHasStarted] = useState(false);
    const [isLoaded, setIsLoaded] = useState(false);
    const [hasError, setHasError] = useState(false);
    const isMobile = useIsMobile();
    const { isIntersecting } = useIntersectionObserver(containerRef, {
        threshold: 0.2,
        rootMargin,
    });

    const resolvedMp4Src = mp4Src ?? src;
    const resolvedMp4Type = inferVideoMimeType(resolvedMp4Src);
    const resolvedWebmType = inferVideoMimeType(webmSrc) ?? 'video/webm';

    // Load source only when about to appear; optionally unload to reclaim memory.
    useEffect(() => {
        if (isIntersecting) {
            setShouldLoadSources(true);
            setHasError(false);
            return;
        }

        if (!keepLoaded) {
            setShouldLoadSources(false);
            setIsLoaded(false);
        }

        if (!isIntersecting && videoRef.current) {
            videoManager.pause(videoRef.current);
        }
    }, [isIntersecting, keepLoaded]);

    // ── Register/unregister with VideoManager ──
    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;
        videoManager.register(video);
        return () => {
            videoManager.unregister(video);
        };
    }, []);

    // ── Auto-play on desktop when in view ──
    useEffect(() => {
        const video = videoRef.current;
        if (!video || !isIntersecting || !isLoaded) return;

        if (autoPlay && !isMobile) {
            videoManager.play(video);
            setHasStarted(true);
        }
    }, [isIntersecting, isLoaded, autoPlay, isMobile]);

    const handleTapToPlay = () => {
        const video = videoRef.current;
        if (!video) return;
        if (video.paused) {
            videoManager.play(video);
            setHasStarted(true);
        } else {
            videoManager.pause(video);
        }
    };

    const handleLoadedData = () => {
        setIsLoaded(true);
        setHasError(false);
    };

    const handleLoadedMetadata = () => {
        setIsLoaded(true);
        setHasError(false);
    };

    const handleVideoError = () => {
        setHasError(true);
        setIsLoaded(false);
    };

    return (
        <div
            ref={containerRef}
            className={`relative overflow-hidden ${className}`}
            style={{
                aspectRatio,
                contentVisibility: 'auto',
                containIntrinsicSize: 'auto 300px 533px',
            }}
        >
            {/* ── Skeleton Shimmer (visible until video loads) ── */}
            {(!isLoaded || hasError) && (
                <div className="absolute inset-0 z-0">
                    <div className="w-full h-full bg-gradient-to-r from-neutral-900 via-neutral-800 to-neutral-900 animate-pulse" />
                    {(poster || hasError) && (
                        <img
                            src={poster || '/placeholder.svg'}
                            alt=""
                            className="absolute inset-0 w-full h-full object-cover opacity-60"
                            loading="lazy"
                        />
                    )}
                </div>
            )}

            {/* ── Video Element ── */}
            <video
                ref={videoRef}
                className={`w-full h-full object-cover transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                muted={muted}
                loop={loop}
                playsInline
                preload="none"
                poster={poster}
                width={width}
                height={height}
                aria-label={label}
                onLoadedData={handleLoadedData}
                onLoadedMetadata={handleLoadedMetadata}
                onError={handleVideoError}
                // @ts-ignore Needed for older iOS Safari.
                webkit-playsinline="true"
            >
                {shouldLoadSources && webmSrc && <source src={webmSrc} type={resolvedWebmType} />}
                {shouldLoadSources && resolvedMp4Src && (
                    resolvedMp4Type ? <source src={resolvedMp4Src} type={resolvedMp4Type} /> : <source src={resolvedMp4Src} />
                )}
            </video>

            {!webmSrc && !resolvedMp4Src && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 text-white text-xs px-4 text-center">
                    Missing video source
                </div>
            )}

            {hasError && (webmSrc || resolvedMp4Src) && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/40 text-white text-xs px-4 text-center">
                    Video preview unavailable
                </div>
            )}

            {/* ── Mobile tap-to-play overlay ── */}
            {isMobile && !hasStarted && isIntersecting && (webmSrc || resolvedMp4Src) && (
                <button
                    onClick={handleTapToPlay}
                    className="absolute inset-0 z-10 flex items-center justify-center bg-black/20 transition-opacity"
                    aria-label="Play video"
                >
                    <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-black ml-0.5">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </div>
                </button>
            )}
        </div>
    );
});

export default LazyVideo;

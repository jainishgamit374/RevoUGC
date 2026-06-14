import { useEffect, useRef, useState, useCallback } from 'react';

interface UseVideoInViewOptions {
    /** Fraction of the element that must be visible before loading (0–1). Default 0.25 */
    threshold?: number;
    /** Extra margin around the viewport for pre-loading. Default '150px' */
    rootMargin?: string;
    /** If true, remove src and pause when the video scrolls out of view. Default true */
    unloadOnExit?: boolean;
}

interface UseVideoInViewReturn {
    /** Attach this to the <video> element */
    videoRef: React.RefObject<HTMLVideoElement>;
    /** True when the video element is inside (or near) the viewport */
    isInView: boolean;
    /** The src to pass to <video> — undefined when out of view */
    activeSrc: string | undefined;
}

/**
 * Manages lazy-loading and viewport-aware playback for a single video element.
 *
 * - Only sets `src` when the video enters the viewport (+ rootMargin buffer)
 * - Optionally removes `src` and pauses when the video exits the viewport
 *   to free memory on long-scrolling pages
 */
export function useVideoInView(
    src: string,
    options: UseVideoInViewOptions = {},
): UseVideoInViewReturn {
    const { threshold = 0.25, rootMargin = '150px', unloadOnExit = true } = options;

    const videoRef = useRef<HTMLVideoElement>(null!);
    const [isInView, setIsInView] = useState(false);

    useEffect(() => {
        const el = videoRef.current;
        if (!el) return;

        if (!('IntersectionObserver' in window)) {
            setIsInView(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                const visible = entry.isIntersecting;
                setIsInView(visible);

                if (!visible && unloadOnExit && el) {
                    el.pause();
                    // Remove src to free the download/buffer
                    el.removeAttribute('src');
                    el.load(); // reset the media element
                }
            },
            { threshold, rootMargin },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [threshold, rootMargin, unloadOnExit]);

    return {
        videoRef,
        isInView,
        activeSrc: isInView ? src : undefined,
    };
}

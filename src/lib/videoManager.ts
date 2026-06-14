/**
 * Global Video Playback Manager (Singleton)
 *
 * Ensures only one video plays at a time across the entire page.
 * Pauses all videos when the browser tab loses focus and resumes
 * the last active one when the tab becomes visible again.
 */

class VideoManager {
    private static instance: VideoManager;
    private activeVideo: HTMLVideoElement | null = null;
    private registeredVideos = new Set<HTMLVideoElement>();
    private initialized = false;

    private constructor() {}

    static getInstance(): VideoManager {
        if (!VideoManager.instance) {
            VideoManager.instance = new VideoManager();
        }
        return VideoManager.instance;
    }

    /**
     * Initialize page-visibility listener (call once at app root).
     * Safe to call multiple times — guards against double-init.
     */
    init(): void {
        if (this.initialized) return;
        this.initialized = true;

        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.pauseAll();
            } else if (this.activeVideo) {
                this.activeVideo.play().catch(() => {});
            }
        });
    }

    /** Register a video element so the manager can track it. */
    register(video: HTMLVideoElement): void {
        this.registeredVideos.add(video);
    }

    /** Unregister a video element (call on unmount). */
    unregister(video: HTMLVideoElement): void {
        this.registeredVideos.delete(video);
        if (this.activeVideo === video) {
            this.activeVideo = null;
        }
    }

    /**
     * Tell the manager that this video wants to play.
     * All other registered videos will be paused first.
     */
    play(video: HTMLVideoElement): void {
        if (this.activeVideo && this.activeVideo !== video) {
            this.activeVideo.pause();
        }
        this.activeVideo = video;
        video.play().catch(() => {});
    }

    /** Pause a specific video. */
    pause(video: HTMLVideoElement): void {
        video.pause();
        if (this.activeVideo === video) {
            this.activeVideo = null;
        }
    }

    /** Pause every registered video. */
    pauseAll(): void {
        this.registeredVideos.forEach((v) => {
            v.pause();
        });
        // Don't clear activeVideo — we'll resume it on tab focus
    }

    /** Get the currently playing video (if any). */
    getActive(): HTMLVideoElement | null {
        return this.activeVideo;
    }
}

export const videoManager = VideoManager.getInstance();

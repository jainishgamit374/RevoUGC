/**
 * Schedules non-critical work in idle periods to improve INP responsiveness.
 */
export function runIdleTask(callback: () => void, timeout = 1200) {
  if (typeof window === 'undefined') {
    callback();
    return;
  }

  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void, options?: { timeout: number }) => number }).requestIdleCallback(
      callback,
      { timeout },
    );
    return;
  }

  window.setTimeout(callback, 1);
}

import { RefObject, useEffect, useState } from 'react';

interface UseIntersectionObserverOptions extends IntersectionObserverInit {
  freezeOnceVisible?: boolean;
}

/**
 * Reusable observer hook for lazy-loading media and deferring heavy UI work.
 */
export function useIntersectionObserver<T extends Element>(
  targetRef: RefObject<T>,
  {
    threshold = 0,
    root = null,
    rootMargin = '0px',
    freezeOnceVisible = false,
  }: UseIntersectionObserverOptions = {},
) {
  const [entry, setEntry] = useState<IntersectionObserverEntry | null>(null);
  const [isIntersecting, setIsIntersecting] = useState(false);

  const shouldFreeze = Boolean(entry?.isIntersecting && freezeOnceVisible);

  useEffect(() => {
    const node = targetRef.current;
    if (!node || shouldFreeze) return;

    if (!('IntersectionObserver' in window)) {
      setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([nextEntry]) => {
        setEntry(nextEntry);
        setIsIntersecting(nextEntry.isIntersecting);
      },
      { threshold, root, rootMargin },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [targetRef, threshold, root, rootMargin, shouldFreeze]);

  return {
    entry,
    isIntersecting,
  };
}

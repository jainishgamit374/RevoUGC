import { useEffect, useState } from 'react';

/**
 * Hook that initializes Lenis smooth scrolling
 */
export function useLenis() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;

    // Native scrolling performs better on most mobile devices.
    if (prefersReducedMotion || isMobileViewport) return;

    let lenis: any = null;
    let rafId: number = 0;
    let isMounted = true;
    let gsapRef: any = null;
    let tickerCallback: ((time: number) => void) | null = null;

    async function init() {
      const { default: Lenis } = await import('lenis');
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      
      if (!isMounted) return;

      gsapRef = gsap;
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
      });

      // Expose globally so modals/overlays can stop/start it
      (window as any).__lenis = lenis;

      // Sync with GSAP ScrollTrigger
      lenis.on('scroll', ScrollTrigger.update);
      
      // Store the ticker callback so we can remove it on cleanup
      tickerCallback = (time: number) => {
        if (lenis) lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerCallback);

      const raf = (time: number) => {
        if (!isMounted || !lenis) return;
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };

      rafId = requestAnimationFrame(raf);
    }

    const scheduleInit = typeof requestIdleCallback !== 'undefined'
      ? requestIdleCallback
      : (cb: () => void) => setTimeout(cb, 50);

    const idleId = scheduleInit(() => init());

    return () => {
      isMounted = false;
      if (typeof cancelIdleCallback !== 'undefined') cancelIdleCallback(idleId as number);
      else clearTimeout(idleId as number);
      if (rafId) cancelAnimationFrame(rafId);
      // Remove ticker callback BEFORE destroying lenis to prevent null access
      if (gsapRef && tickerCallback) {
        gsapRef.ticker.remove(tickerCallback);
      }
      lenis?.destroy();
      lenis = null;
      (window as any).__lenis = null;
    };
  }, []);
}


/**
 * Hook for scroll-based reveal animations
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    const observeNewElements = () => {
      const reveals = document.querySelectorAll('[data-reveal]:not(.revealed)');
      reveals.forEach(el => observer.observe(el));
    };

    // Initial observation
    observeNewElements();

    // Observe changes to the DOM to catch lazy-loaded components
    const mutationObserver = new MutationObserver(observeNewElements);
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}


/**
 * Hook for countdown timer
 */
export function useCountdown(targetDate: Date) {

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) return;
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const mins = Math.floor((diff % 3600000) / 60000);
      const secs = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ days, hours, mins, secs });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}

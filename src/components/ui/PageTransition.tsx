import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PageTransitionProps {
  children: React.ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const overlayRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;

    const paths = overlay.querySelectorAll('.transition-path');
    const text = overlay.querySelector('.transition-text');

    const ctx = gsap.context(() => {
      // Initial state - overlay is visible with text
      gsap.set(paths, { scaleX: 1, transformOrigin: 'left center' });
      gsap.set(text, { opacity: 1, scale: 1 });

      // Exit animation - overlay wipes out when page loads
      const tl = gsap.timeline({ delay: 0.1 });
      tl.to(text, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: 'power2.in'
      })
      .to(paths[0], {
        scaleX: 0,
        duration: 0.8,
        ease: 'expo.inOut'
      }, '-=0.1')
      .to(paths[1], {
        scaleX: 0,
        duration: 0.6,
        ease: 'expo.inOut'
      }, '-=0.5')
      .to(paths[2], {
        scaleX: 0,
        duration: 0.5,
        ease: 'expo.inOut'
      }, '-=0.4');
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* SVG Overlay Transition */}
      <svg
        ref={overlayRef}
        className="fixed inset-0 w-screen h-screen pointer-events-none z-[9999]"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="transitionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="50%" stopColor="hsl(var(--secondary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Background layer */}
        <rect
          className="transition-path"
          x="0"
          y="0"
          width="100"
          height="100"
          fill="url(#transitionGradient)"
        />

        {/* Wave layer 1 */}
        <path
          className="transition-path"
          d="M0,30 Q25,25 50,30 T100,30 L100,50 Q75,55 50,50 T0,50 Z"
          fill="hsl(var(--primary) / 0.9)"
        />

        {/* Wave layer 2 */}
        <path
          className="transition-path"
          d="M0,55 Q25,50 50,55 T100,55 L100,75 Q75,80 50,75 T0,75 Z"
          fill="hsl(var(--secondary) / 0.85)"
        />

        {/* Center text */}
        <text
          className="transition-text"
          x="50"
          y="50"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="white"
          fontSize="4"
          fontFamily="var(--font-display)"
          fontWeight="bold"
          filter="url(#glow)"
        >
          REVOUGC
        </text>

        {/* Decorative lines */}
        <line className="transition-path" x1="35" y1="47" x2="65" y2="47" stroke="white" strokeWidth="0.3" opacity="0.5" />
        <line className="transition-path" x1="35" y1="53" x2="65" y2="53" stroke="white" strokeWidth="0.3" opacity="0.5" />
      </svg>

      {children}
    </>
  );
}

// Hook for triggering page transitions
export function usePageTransition() {
  const navigateWithTransition = (url: string) => {
    const overlay = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      width: 100vw;
      height: 100vh;
      z-index: 99999;
      pointer-events: none;
    `;
    overlay.innerHTML = `
      <defs>
        <linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--secondary))" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="100" height="100" fill="url(#tg)" class="path-1" />
      <rect x="0" y="33" width="100" height="34" fill="hsl(var(--primary) / 0.9)" class="path-2" />
      <rect x="0" y="66" width="100" height="34" fill="hsl(var(--secondary) / 0.85)" class="path-3" />
    `;
    document.body.appendChild(overlay);

    const paths = overlay.querySelectorAll('rect');

    gsap.fromTo(paths[0],
      { scaleX: 0, transformOrigin: 'right center' },
      { scaleX: 1, duration: 0.5, ease: 'expo.inOut' }
    );
    gsap.fromTo(paths[1],
      { scaleX: 0, transformOrigin: 'right center' },
      { scaleX: 1, duration: 0.45, ease: 'expo.inOut', delay: 0.1 }
    );
    gsap.fromTo(paths[2],
      { scaleX: 0, transformOrigin: 'right center' },
      { scaleX: 1, duration: 0.4, ease: 'expo.inOut', delay: 0.15 }
    ).then(() => {
      window.location.href = url;
    });
  };

  return { navigateWithTransition };
}
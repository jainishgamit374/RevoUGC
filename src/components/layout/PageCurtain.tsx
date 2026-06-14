import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';

export default function PageCurtain() {
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    if (!containerRef.current) return;

    const curtain = containerRef.current;
    
    const tl = gsap.timeline();
    tl.to(curtain, { scaleY: 1, transformOrigin: 'top', duration: 0.4, ease: 'power3.in' })
      .to(curtain, { scaleY: 0, transformOrigin: 'bottom', duration: 0.5, ease: 'power3.out', delay: 0.1 });

    return () => {
      tl.kill();
    };
  }, [location.pathname]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 bg-primary z-[10000] pointer-events-none scale-y-0"
    />
  );
}

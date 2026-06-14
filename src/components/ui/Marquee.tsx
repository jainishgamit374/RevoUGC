import { ReactNode } from 'react';

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  pauseOnHover?: boolean;
  className?: string;
}

export default function Marquee({
  children,
  speed = 20,
  pauseOnHover = true,
  className = '',
}: MarqueeProps) {
  return (
    <div className={`overflow-hidden whitespace-nowrap border-y border-border py-4 ${className}`}>
      <div
        className={`inline-block animate-marquee ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''}`}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex gap-8 px-4 items-center">
          {children}
          {children}
          {children}
          {children}
        </div>
      </div>
    </div>
  );
}

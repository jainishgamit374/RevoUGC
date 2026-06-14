import { useEffect, useRef, useState } from 'react';

const CHARS = '!<>-_\\/[]{}—=+*^?#░▒▓';

interface ScrambleTextProps {
  text: string;
  className?: string;
  trigger?: 'hover' | 'load';
}

export default function ScrambleText({ text, className = '', trigger = 'hover' }: ScrambleTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const isAnimating = useRef(false);
  const frame = useRef(0);
  const queue = useRef<{ from: string; to: string; start: number; end: number; char?: string }[]>([]);
  const frameRequest = useRef<number>();

  const update = () => {
    let output = '';
    let complete = 0;
    
    for (let i = 0; i < queue.current.length; i++) {
      let { to, start, end, char } = queue.current[i];
      if (frame.current >= end) {
        complete++;
        output += to;
      } else if (frame.current >= start) {
        if (!char || Math.random() < 0.28) {
          char = CHARS[Math.floor(Math.random() * CHARS.length)];
          queue.current[i].char = char;
        }
        output += `<span class="opacity-50">${char}</span>`;
      } else {
        output += '';
      }
    }

    const container = document.getElementById(`scramble-${text}`);
    if (container) container.innerHTML = output;

    if (complete === queue.current.length) {
      isAnimating.current = false;
    } else {
      frame.current++;
      frameRequest.current = requestAnimationFrame(update);
    }
  };

  const startScramble = () => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    frame.current = 0;
    queue.current = [];
    
    const length = text.length;
    for (let i = 0; i < length; i++) {
      const to = text[i];
      const start = Math.floor(Math.random() * 20);
      const end = start + Math.floor(Math.random() * 20);
      queue.current.push({ from: '', to, start, end });
    }
    
    if (frameRequest.current) cancelAnimationFrame(frameRequest.current);
    update();
  };

  useEffect(() => {
    if (trigger === 'load') {
      startScramble();
    }
    return () => {
      if (frameRequest.current) cancelAnimationFrame(frameRequest.current);
    };
  }, []);

  return (
    <span
      id={`scramble-${text}`}
      className={className}
      onMouseEnter={() => trigger === 'hover' && startScramble()}
    >
      {text}
    </span>
  );
}

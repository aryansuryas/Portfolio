'use client';

import React, { useEffect, useRef } from 'react';

export interface ShinyTextProps {
  text: string;
  color?: string;
  shineColor?: string;
  speed?: number;
  shineWidth?: number;
  softness?: number;
  trigger?: 'loop' | 'hover';
  delay?: number;
  angle?: number;
  bands?: number;
  followPointer?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

function buildShineGradient(
  color: string,
  shineColor: string,
  angle: number,
  shineWidth: number,
  softness: number,
  bands: number
): string {
  const safeBands = Math.max(1, Math.min(6, Math.round(bands)));
  const safeWidth = Math.max(8, Math.min(100, shineWidth));
  const softFactor = Math.max(0.1, Math.min(1, softness));

  // Distribute bands evenly across a 200% gradient canvas
  const stops: string[] = [];
  const step = 100 / safeBands;
  const halfBand = Math.min(step * 0.42, (safeWidth / 100) * step * 0.48);
  const coreHalf = halfBand * (1 - softFactor * 0.72);

  for (let i = 0; i < safeBands; i++) {
    const center = step * (i + 0.5);
    const start = Math.max(0, center - halfBand);
    const innerStart = Math.max(0, center - coreHalf);
    const innerEnd = Math.min(100, center + coreHalf);
    const end = Math.min(100, center + halfBand);

    stops.push(`${color} ${start.toFixed(1)}%`);
    stops.push(`${shineColor} ${innerStart.toFixed(1)}%`);
    stops.push(`${shineColor} ${innerEnd.toFixed(1)}%`);
    stops.push(`${color} ${end.toFixed(1)}%`);
  }

  return `linear-gradient(${angle}deg, ${color} 0%, ${stops.join(', ')}, ${color} 100%)`;
}

export default function ShinyText({
  text,
  color = '#b5b5b5',
  shineColor = '#ff0000',
  speed = 1.3,
  shineWidth = 67,
  softness = 1,
  trigger = 'loop',
  delay = 1,
  angle = 91,
  bands = 3,
  followPointer = false,
  className = '',
  style,
}: ShinyTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hoveredRef = useRef(false);
  const pointerActiveRef = useRef(false);
  const pointerPctRef = useRef(50);

  const backgroundImage = buildShineGradient(color, shineColor, angle, shineWidth, softness, bands);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      el.style.backgroundPosition = '50% 50%';
      return;
    }

    const cycleSec = Math.max(0.4, speed);
    const waitSec = Math.max(0, delay);
    const totalCycle = cycleSec + waitSec;

    let raf = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (followPointer && pointerActiveRef.current) {
        const pos = pointerPctRef.current;
        el.style.backgroundPosition = `${pos.toFixed(1)}% 50%`;
      } else if (trigger === 'hover' && !hoveredRef.current) {
        el.style.backgroundPosition = '100% 50%';
      } else {
        const elapsed = ((now - startTime) / 1000) % totalCycle;
        if (waitSec === 0) {
          // One exact repeat-x tile period for backgroundSize: 250% 100% (100% / (2.5 - 1) * 2.5 = 166.6667%).
          const progress = elapsed / cycleSec;
          const pos = -(progress * (250 / 1.5));
          el.style.backgroundPosition = `${pos.toFixed(2)}% 50%`;
        } else if (elapsed <= cycleSec) {
          const progress = elapsed / cycleSec;
          const pos = 100 - progress * 200; // smooth sweep across gradient
          el.style.backgroundPosition = `${pos.toFixed(2)}% 50%`;
        } else {
          el.style.backgroundPosition = '-100% 50%';
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [delay, followPointer, speed, trigger]);

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (!followPointer || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (!rect.width) return;
    const pct = ((e.clientX - rect.left) / rect.width) * 100;
    pointerActiveRef.current = true;
    pointerPctRef.current = Math.max(-50, Math.min(150, 100 - pct));
  };

  const handlePointerLeave = () => {
    hoveredRef.current = false;
    pointerActiveRef.current = false;
  };

  const handlePointerEnter = () => {
    hoveredRef.current = true;
  };

  return (
    <span
      ref={ref}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
      style={{
        display: 'inline-block',
        backgroundImage,
        backgroundSize: '250% 100%',
        backgroundRepeat: 'repeat-x',
        backgroundPosition: '100% 50%',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        color: 'transparent',
        WebkitTextFillColor: 'transparent',
        ...style,
      }}
    >
      {text}
    </span>
  );
}

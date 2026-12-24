'use client';

import React, { useEffect, useId, useRef, useState } from 'react';

export interface CurvedLoopProps {
  marqueeText?: string;
  shape?: 'line' | 'curve';
  speed?: number;
  curveAmount?: number;
  direction?: 'left' | 'right';
  fontSize?: number;
  fontWeight?: number;
  letterSpacing?: number;
  separator?: string;
  outline?: boolean;
  scrollBoost?: number;
  edgeFade?: number;
  interactive?: boolean;
  pauseOnHover?: boolean;
  separatorColor?: string | null;
  color?: string | null;
  className?: string;
}

export default function CurvedLoop({
  marqueeText = '✦ ARYAN SURYA S',
  shape = 'line',
  speed = 3.6,
  curveAmount = 400,
  direction = 'left',
  fontSize = 96,
  fontWeight = 700,
  letterSpacing = 3,
  separator = '✦',
  outline = false,
  scrollBoost = 0.2,
  edgeFade = 0.6,
  interactive = true,
  pauseOnHover = false,
  separatorColor = null,
  color = null,
  className = '',
}: CurvedLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLSpanElement>(null);
  const svgTextRef = useRef<SVGTextPathElement>(null);

  const offsetRef = useRef(0);
  const unitWidthRef = useRef(0);
  const velocityBoostRef = useRef(0);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const lastXRef = useRef(0);
  const inViewRef = useRef(true);
  const [isDragging, setIsDragging] = useState(false);

  const pathId = useId().replace(/:/g, '');
  const resolvedColor = color ?? 'var(--ink)';
  const resolvedSeparatorColor = separatorColor ?? 'var(--gold)';

  // Strip a duplicate leading separator if the user passed one in marqueeText
  const cleanedLabel = marqueeText
    .replace(new RegExp(`^\\s*\\${separator}\\s*`), '')
    .replace(new RegExp(`\\s*\\${separator}\\s*$`), '')
    .trim();

  const repeatIndices = [0, 1, 2, 3, 4, 5, 6, 7];
  const fadePercent = Math.max(0, Math.min(28, edgeFade * 22));
  const maskGradient =
    fadePercent > 0
      ? `linear-gradient(to right, transparent 0%, black ${fadePercent}%, black ${100 - fadePercent}%, transparent 100%)`
      : undefined;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const measure = () => {
      if (unitRef.current) {
        unitWidthRef.current = unitRef.current.getBoundingClientRect().width || 600;
      }
    };
    measure();

    let lastScrollY = window.scrollY;
    const onScroll = () => {
      if (scrollBoost <= 0) return;
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      velocityBoostRef.current = Math.min(18, velocityBoostRef.current + dy * scrollBoost * 0.12);
    };

    const observer =
      'IntersectionObserver' in window
        ? new IntersectionObserver(
            ([entry]) => {
              inViewRef.current = entry.isIntersecting;
            },
            { rootMargin: '120px 0px' }
          )
        : null;
    observer?.observe(container);

    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    let lastTime = performance.now();
    const dirSign = direction === 'right' ? 1 : -1;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!reducedMotion && inViewRef.current) {
        velocityBoostRef.current *= Math.pow(0.08, dt);
        if (velocityBoostRef.current < 0.01) velocityBoostRef.current = 0;

        const isPaused = (pauseOnHover && hoveredRef.current) || draggingRef.current;
        if (!isPaused) {
          const pxPerSec = (speed * 26 + velocityBoostRef.current * 40) * dirSign;
          offsetRef.current += pxPerSec * dt;
        }

        const unitW = unitWidthRef.current || 600;
        if (shape === 'line' && trackRef.current) {
          while (offsetRef.current <= -unitW) offsetRef.current += unitW;
          while (offsetRef.current >= 0) offsetRef.current -= unitW;
          trackRef.current.style.transform = `translate3d(${offsetRef.current.toFixed(2)}px, 0, 0)`;
        } else if (shape === 'curve' && svgTextRef.current) {
          const pct = ((offsetRef.current % 1000) / 1000) * 100;
          svgTextRef.current.setAttribute('startOffset', `${pct}%`);
        }
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, [direction, pauseOnHover, scrollBoost, shape, speed]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive) return;
    draggingRef.current = true;
    setIsDragging(true);
    lastXRef.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !draggingRef.current) return;
    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;
    offsetRef.current += dx;
  };

  const handlePointerUp = () => {
    if (!interactive) return;
    draggingRef.current = false;
    setIsDragging(false);
  };

  const textStyle: React.CSSProperties = {
    fontFamily: 'var(--font-name), var(--font-jakarta), sans-serif',
    fontSize: `clamp(2.25rem, ${(fontSize / 14.4).toFixed(2)}vw, ${fontSize}px)`,
    fontWeight,
    letterSpacing: `${letterSpacing}px`,
    lineHeight: 1.05,
    color: outline ? 'transparent' : resolvedColor,
    WebkitTextStroke: outline ? `1.5px ${resolvedColor}` : undefined,
  };

  if (shape === 'curve') {
    const viewW = 1440;
    const viewH = Math.max(220, Math.abs(curveAmount) * 0.65 + fontSize * 1.4);
    const midY = viewH * 0.52;
    const d = `M -200,${midY} Q ${viewW / 2},${midY + curveAmount * 0.45} ${viewW + 200},${midY}`;
    const repeatedText = Array.from({ length: 8 })
      .map(() => `${separator} ${cleanedLabel} `)
      .join('');

    return (
      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden select-none py-8 ${
          interactive ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
        } ${className}`}
        style={{
          maskImage: maskGradient,
          WebkitMaskImage: maskGradient,
        }}
        onMouseEnter={() => {
          hoveredRef.current = true;
        }}
        onMouseLeave={() => {
          hoveredRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label={cleanedLabel}
      >
        <svg viewBox={`0 0 ${viewW} ${viewH}`} className="w-full h-auto block overflow-visible">
          <defs>
            <path id={`curve-path-${pathId}`} d={d} fill="none" />
          </defs>
          <text
            style={{
              ...textStyle,
              fill: outline ? 'transparent' : resolvedColor,
              stroke: outline ? resolvedColor : undefined,
            }}
          >
            <textPath ref={svgTextRef} href={`#curve-path-${pathId}`} startOffset="0%">
              {repeatedText}
            </textPath>
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-x-clip border-t border-[var(--paper-line)] bg-[var(--background)] py-8 sm:py-12 select-none touch-pan-y ${
        interactive ? (isDragging ? 'cursor-grabbing' : 'cursor-grab') : ''
      } ${className}`}
      style={{
        maskImage: maskGradient,
        WebkitMaskImage: maskGradient,
      }}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      aria-label={cleanedLabel}
    >
      <div
        ref={trackRef}
        className="flex w-max items-center whitespace-nowrap will-change-transform"
        style={textStyle}
      >
        {repeatIndices.map((idx) => (
          <span
            key={`loop-item-${idx}`}
            ref={idx === 0 ? unitRef : undefined}
            className="inline-flex items-center uppercase"
          >
            <span className="px-6 sm:px-8">{cleanedLabel}</span>
            <span
              aria-hidden="true"
              className="inline-block px-2 sm:px-3"
              style={{
                color: resolvedSeparatorColor,
                WebkitTextStroke: '0px',
              }}
            >
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

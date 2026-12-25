'use client';

import React, { useCallback, useLayoutEffect, useRef } from 'react';
import ShinyText from '@/components/ui/ShinyText';

const PROBE = 200;

export default function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  const fit = useCallback(() => {
    const wrapper = wrapperRef.current;
    const heading = headingRef.current;
    const inner = textRef.current;
    if (!wrapper || !heading || !inner) return;

    const style = getComputedStyle(wrapper);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const measure = wrapper.clientWidth - padLeft - padRight;
    if (!measure || measure < 8) return;

    heading.style.fontSize = `${PROBE}px`;
    const w = inner.scrollWidth || inner.offsetWidth || 1;
    let size = (measure / w) * PROBE;
    heading.style.fontSize = `${size}px`;

    const actualW = inner.scrollWidth || inner.offsetWidth || 1;
    if (actualW > measure) {
      size *= (measure / actualW) * 0.99;
      heading.style.fontSize = `${size}px`;
    }

    const maxH = Math.max(200, (window.innerHeight - 160) * 0.6);
    const h = heading.offsetHeight;
    if (h > maxH && h > 0) {
      size *= maxH / h;
      heading.style.fontSize = `${size}px`;
    }
  }, []);

  useLayoutEffect(() => {
    fit();

    let cancelled = false;
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) {
      fonts.ready
        .then(() => {
          if (!cancelled) fit();
        })
        .catch(() => undefined);
    }

    const onResize = () => fit();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      cancelled = true;
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [fit]);

  return (
    <section
      id="top"
      className="relative z-10 min-h-[100svh] flex items-center justify-center pt-[var(--nav-h)]"
    >
      <div ref={wrapperRef} className="w-full px-4 sm:px-8 lg:px-12 text-center select-none">
        <h1
          ref={headingRef}
          className="m-0 whitespace-nowrap font-black uppercase leading-[1.04] tracking-[-0.025em]"
          style={{
            fontFamily: "var(--font-name), 'Archivo', 'Helvetica Neue', Arial, sans-serif",
            fontSize: 'clamp(2rem, 10.6vw, 10.5rem)',
            wordSpacing: '0.18em',
          }}
        >
          <span ref={textRef} className="inline-block whitespace-nowrap">
            <ShinyText
              text="ARYAN SURYA S"
              color="#b5b5b5"
              shineColor="#ff0000"
              speed={1.3}
              shineWidth={67}
              softness={1}
              trigger="loop"
              delay={1}
              angle={91}
              bands={3}
              followPointer
            />
          </span>
        </h1>
      </div>
    </section>
  );
}

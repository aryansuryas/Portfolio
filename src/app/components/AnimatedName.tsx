'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import styles from './AnimatedName.module.css';

interface AnimatedNameProps {
  text?: string;
}

const PROBE = 240; // px — used to measure relative glyph widths accurately
const FRINGE_OUT = '-10px 0 0 rgba(200, 171, 112, 0.72), 10px 0 0 rgba(20, 58, 44, 0.58)';
const FRINGE_IN = '0px 0 0 rgba(200, 171, 112, 0), 0px 0 0 rgba(20, 58, 44, 0)';

export default function AnimatedName({ text = 'ARYAN SURYA S' }: AnimatedNameProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLSpanElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const driftRef = useRef<gsap.core.Tween | null>(null);
  const inViewRef = useRef<boolean>(true);

  const glyphs = text.split('').map((ch, idx) => ({
    id: `name-glyph-${idx}-${ch === ' ' ? 'sp' : ch}`,
    ch,
    isSpace: ch === ' ',
  }));

  const fit = useCallback(() => {
    const wrapper = wrapperRef.current;
    const line = lineRef.current;
    const name = nameRef.current;
    if (!wrapper || !line || !name) return;

    const style = getComputedStyle(wrapper);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    const measure = wrapper.clientWidth - padLeft - padRight;
    if (!measure || measure < 8) return;

    line.style.fontSize = `${PROBE}px`;
    const w = name.offsetWidth || 1;
    let size = (measure / w) * PROBE;
    line.style.fontSize = `${size}px`;

    const maxH = window.innerHeight * 0.42;
    const h = line.offsetHeight;
    if (h > maxH && h > 0) {
      size *= maxH / h;
      line.style.fontSize = `${size}px`;
    }
  }, []);

  const play = useCallback(() => {
    const wrapper = wrapperRef.current;
    const line = lineRef.current;
    if (!wrapper || !line) return;

    const chars = wrapper.querySelectorAll<HTMLSpanElement>(`.${styles.char}`);
    if (!chars.length) return;

    tlRef.current?.kill();
    driftRef.current?.kill();
    gsap.set(line, { y: 0 });

    // Act I — gather: letters fold up from the baseline and converge from both ends
    gsap.set(chars, {
      yPercent: 130,
      scale: 1.38,
      rotate: -7,
      opacity: 0,
      filter: 'blur(7px)',
      textShadow: FRINGE_OUT,
      transformOrigin: '50% 60%',
    });

    wrapper.style.opacity = '1';

    const edges = { each: 0.045, from: 'edges' as const };
    const tl = gsap.timeline({ delay: 0.12 });
    tlRef.current = tl;

    tl.to(
      chars,
      {
        yPercent: 0,
        scale: 1,
        rotate: 0,
        opacity: 1,
        duration: 1.1,
        ease: 'expo.out',
        stagger: edges,
      },
      0
    );

    // Act II — blur clears early, then the champagne gold / dark green plates resolve cleanly
    tl.to(
      chars,
      {
        filter: 'blur(0px)',
        duration: 0.7,
        ease: 'power2.out',
        stagger: edges,
        onComplete: () => {
          gsap.set(chars, { filter: 'none' });
        },
      },
      0.06
    );

    tl.fromTo(
      chars,
      { textShadow: FRINGE_OUT },
      {
        textShadow: FRINGE_IN,
        duration: 1.5,
        ease: 'power3.out',
        stagger: edges,
      },
      0.34
    );

    // Act III — wave pulse travels left to right
    tl.to(
      chars,
      {
        scale: 0.93,
        yPercent: 7,
        duration: 0.32,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: 1,
        stagger: { each: 0.05, from: 'start' },
      },
      2.2
    );

    // Act IV — slow idle breath (paused automatically when offscreen)
    driftRef.current = gsap.to(line, {
      y: -6,
      duration: 3.2,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
      delay: 3.7,
      paused: !inViewRef.current,
    });
  }, []);

  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    fit();
    if (!reduced) wrapper.style.opacity = '0';

    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      fit();
      if (reduced) {
        wrapper.style.opacity = '';
        return;
      }
      try {
        play();
      } catch {
        wrapper.style.opacity = '';
        gsap.set(wrapper.querySelectorAll(`.${styles.char}`), { clearProps: 'all' });
      }
    };

    const timer = window.setTimeout(start, 1800);
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    if (fonts?.ready) {
      fonts.ready
        .then(() => {
          window.clearTimeout(timer);
          fit();
          start();
        })
        .catch(() => undefined);
    }

    const onResize = () => fit();
    const onFontsDone = () => fit();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    fonts?.addEventListener?.('loadingdone', onFontsDone);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      fonts?.removeEventListener?.('loadingdone', onFontsDone);
      tlRef.current?.kill();
      driftRef.current?.kill();
      tlRef.current = null;
      driftRef.current = null;
      wrapper.style.opacity = '';
    };
  }, [fit, play]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        if (!driftRef.current) return;
        if (entry.isIntersecting) {
          driftRef.current.resume();
        } else {
          driftRef.current.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(wrapper);
    return () => observer.disconnect();
  }, []);

  const handleReplay = () => {
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) play();
  };

  return (
    <div
      ref={wrapperRef}
      className={styles.wrapper}
      onClick={handleReplay}
      title="Click to replay animation"
    >
      <h1 className={styles.heading} aria-label={text}>
        <span ref={lineRef} className={styles.line} aria-hidden="true">
          <span ref={nameRef} className={styles.name}>
            {glyphs.map((glyph) =>
              glyph.isSpace ? (
                <span key={glyph.id} className={styles.space} />
              ) : (
                <span key={glyph.id} className={styles.char}>
                  {glyph.ch}
                </span>
              )
            )}
          </span>
        </span>
      </h1>
    </div>
  );
}

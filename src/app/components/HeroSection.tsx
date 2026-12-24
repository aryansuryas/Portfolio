'use client';

import React from 'react';
import AnimatedName from './AnimatedName';

export default function HeroSection() {
  return (
    <section id="top" className="relative z-10 min-h-[80vh] flex flex-col justify-center pt-24">
      <div className="mx-auto flex w-full flex-col items-center text-center">
        <div className="w-full mb-6">
          <AnimatedName text="ARYAN SURYA S" />
        </div>

        <p className="mx-auto px-6 text-xl sm:text-2xl leading-relaxed text-[var(--ink-soft)] max-w-2xl">
          Computer Science &amp; AI Builder. Engineering fast, hyper-scalable applications.
        </p>
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import { motion, type Variants } from 'framer-motion';

export default function HeroSection() {
  const container: Variants = {
    show: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const item: Variants = {
    hidden: { y: 20 },
    show: { y: 0, opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section id="top" className="relative z-10 min-h-[80vh] flex flex-col justify-center pt-24">
      <div className="w-full px-4 sm:px-8 lg:px-12">
        <motion.div
          variants={container}
          initial={false}
          animate="show"
          className="mx-auto flex w-full flex-col items-center text-center"
        >
          <motion.h1
            variants={item}
            style={{
              wordSpacing: '0.28em',
              WebkitTextStroke: '0.025em currentColor',
            }}
            className="hero-name uppercase whitespace-nowrap text-[clamp(2.2rem,10.8vw,10.5rem)] font-extrabold leading-[0.95] tracking-[-0.02em] mb-6 text-[var(--ink)]"
          >
            ARYAN SURYA S
          </motion.h1>

          <motion.p
            variants={item}
            className="mx-auto text-xl sm:text-2xl leading-relaxed text-[var(--ink-soft)] max-w-2xl"
          >
            Computer Science &amp; AI Builder. Engineering fast, hyper-scalable applications.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}

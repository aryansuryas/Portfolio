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
      <div className="content-shell">
        <motion.div
          variants={container}
          initial={false}
          animate="show"
          className="mx-auto flex w-full flex-col items-center text-center"
        >
          <motion.h1
            variants={item}
            className="hero-name sm:whitespace-nowrap text-[clamp(2.4rem,10.2vw,8.75rem)] font-extrabold leading-[0.95] tracking-[-0.035em] mb-6 text-[var(--ink)]"
          >
            ARYAN SURYA S
          </motion.h1>

          <motion.a
            variants={item}
            className="button resume-download-button min-h-[44px] mb-7 transition-all duration-300 ease-out"
            href="/Aryan_Surya_S_Resume.pdf"
            download="Aryan_Surya_S_Resume.pdf"
          >
            Resume
          </motion.a>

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

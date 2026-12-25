'use client';

import React from 'react';
import AccordionGallery from '@/components/ui/AccordionGallery';
import { TECH_STACK_ITEMS } from '@/data/techStack';

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="section bg-[var(--background)]">
      <div className="content-shell">
        <div className="mb-10">
          <h2 className="sec-head">Ideas in motion.</h2>
        </div>
        <AccordionGallery
          items={TECH_STACK_ITEMS}
          defaultIndex={2}
          expandRatio={0.52}
          trigger="hover"
        />
      </div>
    </section>
  );
}

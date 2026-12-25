'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { useState, type FocusEvent, type MouseEvent, type PointerEvent } from 'react';
import TechIcon from './TechIcon';

export interface AccordionGalleryItem {
  label: string;
  link: string;
  items: string[];
}

interface AccordionGalleryProps {
  items: AccordionGalleryItem[];
  defaultIndex?: number;
  expandRatio?: number;
  trigger?: 'hover' | 'click';
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function AccordionGallery({
  items,
  defaultIndex = 0,
  trigger = 'hover',
}: AccordionGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(
    Math.min(Math.max(defaultIndex, 0), Math.max(items.length - 1, 0))
  );

  if (!items.length) return null;

  // Real mouse hover only. Touch taps fire focus + click, which both activate
  // the same row, so pointer-enter must ignore touch pointers.
  const handleItemPointerEnter = (event: PointerEvent<HTMLAnchorElement>, index: number) => {
    if (trigger === 'hover' && event.pointerType === 'mouse') setActiveIndex(index);
  };

  // The mouse leaving the whole gallery collapses every panel — hover out hides.
  const handleGalleryPointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (trigger === 'hover' && event.pointerType === 'mouse') setActiveIndex(null);
  };

  // Keyboard focus leaving the gallery also collapses the open panel.
  const handleGalleryBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setActiveIndex(null);
    }
  };

  const handleItemClick = (event: MouseEvent<HTMLAnchorElement>, index: number) => {
    // Every entry is an in-page placeholder link, so never jump the page.
    // Always activate the tapped row; on touch the preceding focus does the same.
    event.preventDefault();
    setActiveIndex(index);
  };

  return (
    <div
      className="accordion-gallery"
      role="list"
      aria-label="Selected visual work"
      onPointerLeave={handleGalleryPointerLeave}
      onBlur={handleGalleryBlur}
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex;
        return (
          <div role="listitem" key={item.label} className="accordion-gallery__row">
            <a
              href={item.link}
              className={`accordion-gallery__item ${isActive ? 'is-active' : ''}`}
              aria-label={`Open ${item.label}`}
              aria-expanded={isActive}
              onPointerEnter={(event) => handleItemPointerEnter(event, index)}
              onFocus={() => setActiveIndex(index)}
              onClick={(event) => handleItemClick(event, index)}
            >
              <span className="accordion-gallery__heading">
                <span className="accordion-gallery__index" aria-hidden="true">
                  0{index + 1}
                </span>
                <span className="accordion-gallery__label">{item.label}</span>
              </span>

              <motion.span
                className="accordion-gallery__tags"
                aria-label={`${item.label} technologies`}
                initial={false}
                animate={
                  isActive
                    ? { height: 'auto', opacity: 1, marginTop: '1.15rem' }
                    : { height: 0, opacity: 0, marginTop: '0rem' }
                }
                transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }}
              >
                <span className="accordion-gallery__tag-row">
                  {item.items.map((technology) => (
                    <span key={technology} className="accordion-gallery__tag">
                      <TechIcon name={technology} />
                      <span className="accordion-gallery__tag-name">{technology}</span>
                    </span>
                  ))}
                </span>
              </motion.span>
            </a>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { X } from 'lucide-react';

interface AchievementItem {
  id: string;
  category: string;
  badge: string;
  badgeImage?: string;
  badgeAlt?: string;
  badgeShape?: 'sticker' | 'certificate';
  verifyUrl?: string;
  title: string;
  description: string;
  dateOrIssuer: string;
}

const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'nptel-java',
    category: 'Certification',
    badge: 'NPTEL / IIT',
    badgeImage: '/badges/nptel-java-certificate.jpg',
    badgeAlt: 'NPTEL Elite Online Certification — Programming in Java awarded to Aryan Surya S',
    badgeShape: 'certificate',
    title: 'NPTEL Certified — Programming in Java',
    description:
      'Completed the official NPTEL certification course in Java Programming with high academic distinction, mastering core OOP principles, multithreading, and collections.',
    dateOrIssuer: 'NPTEL / IIT',
  },
  {
    id: 'oracle-oci',
    category: 'Cloud Systems',
    badge: 'Oracle',
    badgeImage: '/badges/oracle-oci-certificate.jpg',
    badgeAlt:
      'Oracle Cloud Infrastructure 2025 Certified Generative AI Professional certificate awarded to Aryan Surya S',
    badgeShape: 'certificate',
    title: 'Oracle Cloud Infrastructure (OCI) Certified',
    description:
      'Certified in Oracle Cloud Infrastructure 2025 Generative AI Professional by Oracle University, covering cloud-based AI deployment, LLM architectures, and OCI services.',
    dateOrIssuer: 'Oracle Cloud',
  },
  {
    id: 'google-genai',
    category: 'Artificial Intelligence',
    badge: 'Google',
    title: 'Google Generative AI Fundamentals',
    description:
      'Certified in Large Language Models (LLMs), prompt engineering strategies, and generative AI application architectures.',
    dateOrIssuer: 'Google Cloud',
  },
  {
    id: 'claude-101',
    category: 'Course Completion',
    badge: 'Claude Academy',
    badgeImage: '/badges/claude-101-badge.png',
    badgeAlt: 'Claude 101 Course Completion Badge presented to Aryan Surya S by Claude Academy',
    badgeShape: 'sticker',
    verifyUrl: 'https://academy.claude.com/verify/73315c06c446c6f85350c51616c9ff42',
    title: 'Claude 101 — Claude Academy',
    description:
      'Completed the official Claude 101 course by Anthropic’s Claude Academy, covering core AI workflows, effective prompting, and practical ways to work with Claude.',
    dateOrIssuer: 'Claude Academy',
  },
];

function AchievementRow({
  item,
  index,
  onPreview,
}: {
  item: AchievementItem;
  index: number;
  onPreview: (item: AchievementItem) => void;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <motion.article
      ref={ref}
      initial={{ y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative py-10 border-b border-[var(--paper-line)] hover:bg-[var(--paper-panel)] transition-all duration-300 ease-out px-4 -mx-4 rounded-xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-[180px_1fr] gap-6 items-center">
        <div className="flex flex-col gap-1.5">
          {item.badgeImage && item.verifyUrl ? (
            <a
              href={item.verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Verify ${item.title} credential (opens in a new tab)`}
              className="inline-flex w-fit min-w-[44px] min-h-[44px] items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--wine)] transition-all duration-300 ease-out hover:scale-105"
            >
              <Image
                src={item.badgeImage}
                alt={item.badgeAlt ?? `${item.title} badge`}
                width={116}
                height={116}
                className="h-[7.25rem] w-[7.25rem] object-contain drop-shadow-[0_6px_14px_rgba(13,41,30,0.12)]"
              />
            </a>
          ) : item.badgeImage && item.badgeShape === 'certificate' ? (
            <button
              type="button"
              onClick={() => onPreview(item)}
              aria-label={`View ${item.title} certificate`}
              className="group/cert relative inline-flex w-fit min-w-[44px] min-h-[44px] overflow-hidden rounded-lg border border-[var(--paper-line)] bg-white shadow-[0_6px_16px_rgba(13,41,30,0.1)] hover:border-[var(--gold)] hover:scale-[1.03] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--wine)] transition-all duration-300 ease-out cursor-zoom-in"
            >
              <Image
                src={item.badgeImage}
                alt={item.badgeAlt ?? `${item.title} certificate`}
                width={160}
                height={105}
                className="h-auto w-[156px] object-cover"
              />
            </button>
          ) : (
            <>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--wine)]">
                {item.badge}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--ink-soft)] font-medium">
                {item.category}
              </span>
            </>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="section-subhead text-2xl md:text-3xl font-bold text-[var(--ink)] tracking-[-0.02em] group-hover:text-[var(--wine)] transition-all duration-300 ease-out">
            {item.title}
          </h3>
          <p className="text-[var(--ink-soft)] leading-relaxed max-w-3xl">{item.description}</p>
        </div>
      </div>
    </motion.article>
  );
}

export default function AchievementsSection() {
  const [selected, setSelected] = useState<AchievementItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <section id="achievements" className="section relative overflow-hidden">
      <div className="content-shell">
        <div className="mb-16">
          <p className="eyebrow">03 / Distinction</p>
          <h2 className="sec-head">Key Achievements</h2>
        </div>

        <div className="border-t border-[var(--paper-line)]">
          {ACHIEVEMENTS.map((item, i) => (
            <AchievementRow key={item.id} item={item} index={i} onPreview={setSelected} />
          ))}
        </div>
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected?.badgeImage && (
              <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-8">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSelected(null)}
                  className="modal-backdrop absolute inset-0"
                />

                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-label={selected.title}
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  className="relative z-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-[var(--paper-line)] bg-[var(--background)] p-3 sm:p-5 shadow-2xl"
                >
                  <button
                    type="button"
                    aria-label="Close certificate preview"
                    onClick={() => setSelected(null)}
                    className="absolute top-4 right-4 z-20 inline-flex min-w-[44px] min-h-[44px] items-center justify-center rounded-full border border-[var(--paper-line)] bg-[var(--background)] text-[var(--ink)] shadow-md hover:bg-[var(--ink)] hover:text-[#faf6ee] transition-all duration-300 ease-out"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>

                  <div className="flex items-center justify-center overflow-hidden rounded-xl bg-white">
                    <Image
                      src={selected.badgeImage}
                      alt={selected.badgeAlt ?? selected.title}
                      width={2000}
                      height={1309}
                      sizes="(max-width: 768px) 95vw, 900px"
                      className="max-h-[86svh] w-auto h-auto object-contain"
                      priority
                    />
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

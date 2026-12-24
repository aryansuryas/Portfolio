'use client';

import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GitBranch, Globe, X } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  details: string;
  architecture: string;
  challenge: string;
  tags: string[];
  github?: string;
  demo?: string;
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 7.01c.85 0 1.7.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.85v2.57c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"
      />
    </svg>
  );
}

const PROJECTS: Project[] = [
  {
    title: 'Parallax Earth',
    description: 'A cinematic scroll-driven journey through 13.8 billion years of history.',
    details:
      'Engineered a full-screen web experience using Three.js and GSAP. Each scroll position is mapped to a distinct cosmic era with synchronized particle systems and ambient audio.',
    architecture: 'React + Three.js + GSAP + Howler.js for spatial audio and smooth transitions.',
    challenge:
      'Orchestrating complex animation sequences while maintaining 60fps across different devices.',
    tags: ['Three.js', 'GSAP', 'React'],
    github: 'https://github.com/aryansuryas/Parallax-Earth',
  },
  {
    title: 'Hand Frame FX',
    description: 'Gesture-controlled visual effects using real-time computer vision.',
    details:
      'Tracks hands via MediaPipe and applies stylized visual effects inside a hand-framed region using OpenCV. Includes jitter smoothing and gesture-based UI controls.',
    architecture: 'Python + OpenCV + MediaPipe + NumPy for real-time landmark processing.',
    challenge:
      'Eliminating tracking jitter and ensuring low-latency mask generation for real-time feedback.',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    github: 'https://github.com/aryansuryas/Hand-Frame-FX',
  },
  {
    title: 'Hand Frame Addition',
    description: 'Real-time gesture calculator for touchless interaction.',
    details:
      'Detects raised fingers to compute live arithmetic sums. Uses geometric rules for reliable finger extension detection and features a live HUD.',
    architecture: 'Python + MediaPipe for hand landmark interpretation and HUD overlay.',
    challenge:
      'Designing a reliable heuristic for finger curl detection that works across various hand orientations.',
    tags: ['AI', 'Computer Vision', 'Python'],
    github: 'https://github.com/aryansuryas/Hand-Frame-Addition',
  },
];

export default function ProjectsSection() {
  const [selected, setSelected] = React.useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = selected ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selected]);

  return (
    <section id="projects" className="relative z-10 section bg-[var(--background)]">
      <div className="content-shell">
        <div className="mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow">01 / Selected Work</p>
            <h2 className="sec-head">Featured Projects</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onClick={() => setSelected(project)}
              className="group cursor-pointer h-full"
            >
              <div className="relative h-full min-h-[24rem] bg-[var(--paper-panel)] border border-[var(--paper-line)] rounded-[2.5rem] p-8 sm:p-10 flex flex-col justify-between overflow-hidden hover:border-[var(--gold)] hover:shadow-xl hover:shadow-[var(--wine-glow)] transition-all duration-300 ease-out">
                {/* Decorative background number */}
                <span className="project-card-num pointer-events-none absolute top-14 right-7 text-[9.5rem] font-black select-none leading-none transition-all duration-300 ease-out group-hover:-translate-y-4">
                  {index + 1}
                </span>

                <div className="flex justify-between items-start relative z-10 mb-12">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[var(--wine)] uppercase">
                    Build 0{index + 1}
                  </span>
                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      onClick={(event) => event.stopPropagation()}
                      className="min-w-[44px] min-h-[44px] w-12 h-12 rounded-full border border-[var(--gold)] flex items-center justify-center bg-[var(--background)] text-[var(--ink)] group-hover:bg-[var(--wine)] group-hover:text-[#faf6ee] group-hover:border-[var(--wine)] transition-all duration-300 ease-out"
                    >
                      <GithubIcon />
                    </a>
                  ) : (
                    <div className="min-w-[44px] min-h-[44px] w-12 h-12 rounded-full border border-[var(--gold)] flex items-center justify-center bg-[var(--background)] text-[var(--ink)] group-hover:bg-[var(--wine)] group-hover:text-[#faf6ee] group-hover:border-[var(--wine)] transition-all duration-300 ease-out">
                      <GithubIcon />
                    </div>
                  )}
                </div>

                <div className="relative z-10">
                  <h3 className="section-subhead text-3xl font-bold text-[var(--ink)] mb-4 tracking-[-0.025em] leading-none group-hover:translate-x-2 transition-all duration-300 ease-out">
                    {project.title}
                  </h3>
                  <p className="text-[var(--ink-soft)] text-lg leading-relaxed mb-8">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={`${project.title}-${tag}`}
                        className="font-mono text-xs font-medium uppercase tracking-widest px-3 py-1 bg-[var(--background)] border border-[var(--paper-line)] rounded-full text-[var(--ink)] group-hover:border-[var(--gold)] transition-all duration-300 ease-out"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 sm:p-12">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="modal-backdrop absolute inset-0"
            />

            <motion.article
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl max-h-[90svh] overflow-y-auto bg-[var(--background)] rounded-[2.5rem] sm:rounded-[3rem] shadow-2xl border border-[var(--paper-line)]"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 sm:top-8 sm:right-8 min-w-[44px] min-h-[44px] w-12 h-12 rounded-full border border-[var(--paper-line)] flex items-center justify-center text-[var(--ink-soft)] hover:bg-[var(--ink)] hover:text-[#faf6ee] transition-all duration-300 ease-out z-20"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8 sm:p-12 lg:p-16 bg-[var(--paper-panel)] flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[var(--paper-line)]">
                  <p className="eyebrow text-[var(--wine)] mb-6">Selected Build</p>
                  <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] text-[var(--ink)] mb-6 leading-[0.95]">
                    {selected.title}
                  </h2>
                  <p className="text-lg sm:text-xl text-[var(--ink-soft)] leading-relaxed mb-8">
                    {selected.details}
                  </p>

                  <div className="flex flex-wrap gap-4">
                    {selected.github && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-primary min-h-[44px]"
                      >
                        <GitBranch size={18} /> Source Code
                      </a>
                    )}
                    {selected.demo && (
                      <a
                        href={selected.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="button button-secondary min-h-[44px]"
                      >
                        <Globe size={18} /> Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center gap-10">
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--wine)] mb-4">
                      Architecture
                    </h4>
                    <p className="text-[var(--ink-soft)] leading-relaxed font-medium">
                      {selected.architecture}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-[var(--wine)] mb-4">
                      The Challenge
                    </h4>
                    <p className="text-[var(--ink-soft)] leading-relaxed font-medium">
                      {selected.challenge}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selected.tags.map((tag) => (
                      <span
                        key={`modal-${selected.title}-${tag}`}
                        className="font-mono text-xs uppercase tracking-widest px-4 py-2 bg-[var(--paper-panel)] rounded-xl font-semibold border border-[var(--paper-line)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

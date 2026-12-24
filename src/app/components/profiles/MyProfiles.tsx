'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { profiles, type ProfileItem } from './profiles';
import styles from './MyProfiles.module.css';

function ProfilePreview({ profile }: { profile: ProfileItem }) {
  const [src, setSrc] = useState(profile.image);
  const isSvg = src.endsWith('.svg');

  return (
    <Image
      src={src}
      alt={`${profile.name} profile preview`}
      fill
      sizes="(max-width: 768px) 95vw, 1100px"
      unoptimized={isSvg}
      onError={() => {
        if (profile.fallbackImage && src !== profile.fallbackImage) {
          setSrc(profile.fallbackImage);
        }
      }}
    />
  );
}

export default function MyProfiles() {
  return (
    <section id="profiles" className={styles.section} aria-labelledby="profiles-heading">
      <div className="content-shell">
        <header className={styles.intro}>
          <div>
            <p className="eyebrow">04 / Profiles</p>
            <h2 className="sec-head" id="profiles-heading">
              Around the web
            </h2>
          </div>
          <p className={styles.introCopy}>
            Scroll through the stacked deck to explore my LeetCode, YouTube, LinkedIn, and GitHub
            profiles.
          </p>
        </header>
      </div>

      {/* All cards share this container so each stays pinned while the next slides over it. */}
      <div className={styles.stack}>
        {profiles.map((profile, index) => (
          <article
            key={profile.name}
            className={styles.card}
            style={
              {
                '--card-bg': profile.background,
                '--card-fg': profile.color,
                '--card-accent': profile.accent,
                '--card-border': profile.border,
                '--window-bg': profile.windowBg,
                '--window-dot': profile.windowDot,
                zIndex: index + 1,
              } as React.CSSProperties
            }
          >
            <div className={styles.tabRow}>
              <div className={styles.tab}>
                <span>Profile {String(index + 1).padStart(2, '0')}</span>
                <span className={styles.tabHandle}>{profile.handle}</span>
              </div>
              <svg
                className={styles.slant}
                viewBox="0 0 54 44"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path d="M0 0H4.5C13 0 18.5 2 22.5 10L34.5 34C38.5 42 44 44 54 44H0Z" />
                <path
                  className={styles.slantStroke}
                  vectorEffect="non-scaling-stroke"
                  d="M0 0.5H4.5C13 0.5 18.5 2.5 22.5 10.5L34.5 34.5C38.5 42.5 44 43.5 54 43.5"
                />
              </svg>
            </div>

            <div className={styles.body}>
              <div className={styles.inner}>
                <div className={styles.header}>
                  <div className={styles.titleGroup}>
                    <span className={styles.meta}>{profile.meta}</span>
                    <h3 className={styles.title}>{profile.name}</h3>
                  </div>

                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.link}
                    aria-label={`View ${profile.name} profile (opens in a new tab)`}
                  >
                    <span>View profile</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 16 16"
                      fill="none"
                      className={styles.arrow}
                    >
                      <path
                        d="M3 8h10M9 4l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                </div>

                {/* Browser-style frame: fills remaining height so previews scale cleanly. */}
                <div className={styles.window}>
                  <div className={styles.windowBar} aria-hidden="true">
                    <div className={styles.windowDots}>
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className={styles.windowUrl}>
                      {profile.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                    </span>
                    <span style={{ width: '2.25rem' }} />
                  </div>
                  <div className={styles.preview}>
                    <ProfilePreview profile={profile} />
                  </div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

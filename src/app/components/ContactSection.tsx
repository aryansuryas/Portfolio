'use client';

import React, { useEffect, useState } from 'react';
import { Send } from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '6a4ad1c8-ca5e-41a6-93d7-9ff4cc4ee736';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const RATE_LIMIT_KEY = 'portfolio-contact-submissions';
const MAX_SUBMISSIONS = 2;
const WINDOW_MS = 24 * 60 * 60 * 1000; // 24 hours

function readRecentSubmissions(): number[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RATE_LIMIT_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const cutoff = Date.now() - WINDOW_MS;
    return parsed.filter((ts): ts is number => typeof ts === 'number' && ts > cutoff);
  } catch {
    return [];
  }
}

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [submissions, setSubmissions] = useState<number[]>([]);
  const [limitError, setLimitError] = useState('');

  useEffect(() => {
    setMounted(true);
    setSubmissions(readRecentSubmissions());
  }, []);

  const remaining = Math.max(0, MAX_SUBMISSIONS - submissions.length);
  const isLimited = mounted && remaining === 0;

  const getResetLabel = () => {
    if (!submissions.length) return 'tomorrow';
    const oldest = Math.min(...submissions);
    const msLeft = Math.max(0, oldest + WINDOW_MS - Date.now());
    const hours = Math.ceil(msLeft / (60 * 60 * 1000));
    return hours <= 1 ? 'about 1 hour' : `about ${hours} hours`;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setLimitError('');
    const recent = readRecentSubmissions();
    setSubmissions(recent);

    if (recent.length >= MAX_SUBMISSIONS) {
      e.preventDefault();
      setLimitError(
        `Submission limit reached (${MAX_SUBMISSIONS} messages per 24 hours). Please try again in ${getResetLabel()}.`
      );
      return;
    }

    const updated = [...recent, Date.now()];
    try {
      window.localStorage.setItem(RATE_LIMIT_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    setSubmissions(updated);
    setSubmitting(true);
  };

  return (
    <section id="contact" className="section contact-section bg-[var(--background)]">
      <div className="content-shell">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="lg:pt-16">
            <h2 className="sec-head mb-8">Get In Touch</h2>
          </div>

          <div className="bg-[var(--paper-panel)] p-8 sm:p-10 rounded-3xl border border-[var(--paper-line)]">
            <form
              action={WEB3FORMS_ENDPOINT}
              method="POST"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
              <input type="hidden" name="subject" value="New message from Portfolio" />
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              <label htmlFor="contact-name" className="sr-only">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                disabled={isLimited}
                placeholder="Name"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out disabled:opacity-60 disabled:cursor-not-allowed"
              />

              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                disabled={isLimited}
                placeholder="Email"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out disabled:opacity-60 disabled:cursor-not-allowed"
              />

              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                disabled={isLimited}
                placeholder="Message"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out disabled:opacity-60 disabled:cursor-not-allowed"
              />

              <button
                type="submit"
                className="button button-primary min-h-[44px] w-full disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={submitting || isLimited}
              >
                <Send size={16} aria-hidden="true" />{' '}
                {isLimited ? 'Limit reached (2 / 2)' : submitting ? 'Submitting...' : 'Submit'}
              </button>

              {mounted && (
                <p className="text-center font-mono text-xs uppercase tracking-widest text-[var(--ink-soft)]">
                  {isLimited
                    ? `Maximum ${MAX_SUBMISSIONS} messages sent — try again in ${getResetLabel()}.`
                    : `${remaining} of ${MAX_SUBMISSIONS} messages remaining (24h limit)`}
                </p>
              )}

              {limitError && (
                <p className="text-center text-sm font-medium text-[var(--wine)]" role="alert">
                  {limitError}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import React, { useState } from 'react';
import { Send } from 'lucide-react';

const WEB3FORMS_ACCESS_KEY = '6a4ad1c8-ca5e-41a6-93d7-9ff4cc4ee736';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export default function ContactSection() {
  const [submitting, setSubmitting] = useState(false);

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
              onSubmit={() => setSubmitting(true)}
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
                placeholder="Name"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out"
              />

              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                placeholder="Email"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out"
              />

              <label htmlFor="contact-message" className="sr-only">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={4}
                placeholder="Message"
                className="w-full min-h-[44px] p-4 bg-[var(--background)] border border-[var(--paper-line)] rounded-xl text-[var(--ink)] placeholder:text-[#555555] focus:outline-none focus:border-[var(--wine)] focus:ring-1 focus:ring-[var(--gold)] transition-all duration-300 ease-out"
              />

              <button
                type="submit"
                className="button button-primary min-h-[44px] w-full"
                disabled={submitting}
              >
                <Send size={16} aria-hidden="true" /> {submitting ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

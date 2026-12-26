import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono, Fraunces, Archivo } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import '@/styles/globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mono-ibm',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
  style: ['normal', 'italic'],
});

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-name',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#faf6ee',
};

export const metadata: Metadata = {
  ...(SITE_URL ? { metadataBase: SITE_URL } : {}),
  title: 'Aryan Surya S — Computer Science & AI Builder',
  description:
    'Building high-performance full-stack applications with a focus on computer vision and cosmic web experiences.',
  openGraph: {
    title: 'Aryan Surya S',
    description: 'Computer Science & AI Builder',
    ...(SITE_URL ? { url: SITE_URL.toString() } : {}),
    siteName: 'Aryan Surya Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aryan Surya S',
    description: 'Computer Science & AI Builder',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} ${fraunces.variable} ${archivo.variable} scroll-smooth`}
    >
      <body className="antialiased overflow-x-clip selection:bg-[var(--wine)] selection:text-[#faf6ee]">
        <div className="grain-overlay pointer-events-none" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}

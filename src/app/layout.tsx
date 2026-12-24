import React from 'react';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter, Fraunces, Oswald } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import '../styles/tailwind.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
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

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#faf6ee',
};

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: 'Aryan Surya S — Computer Science & AI Builder',
  description:
    'Building high-performance full-stack applications with a focus on computer vision and cosmic web experiences.',
  openGraph: {
    title: 'Aryan Surya S',
    description: 'Computer Science & AI Builder',
    url: SITE_URL.toString(),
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
      className={`${inter.variable} ${ibmPlexMono.variable} ${fraunces.variable} ${oswald.variable} scroll-smooth`}
    >
      <body className="antialiased selection:bg-[var(--wine)] selection:text-[#faf6ee]">
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import Footer from '@/components/layout/Footer';
import Navbar from '@/components/layout/Navbar';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import StyleguidePreview from './StyleguidePreview';

export const metadata: Metadata = {
  title: 'Styleguide Tokens | Aryan Surya S',
  description: 'Inspect and export extracted website design tokens as a Tailwind theme.',
};

export default function StyleguidePage() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <StyleguidePreview />
      </main>
      <Footer />
    </ThemeProvider>
  );
}

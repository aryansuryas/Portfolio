'use client';
import React from 'react';
import HeroSection from './components/HeroSection';
import FeaturedWork from './components/FeaturedWork';
import MyProfiles from './components/profiles/MyProfiles';
import AchievementsSection from './components/AchievementsSection';
import EducationSection from './components/EducationSection';
import ContactSection from './components/ContactSection';
import CurvedLoop from './components/CurvedLoop';
import SiteNav from './components/SiteNav';
import SiteFooter from './components/SiteFooter';
import { ThemeProvider } from './components/ThemeProvider';
import AccordionGallery from './components/AccordionGallery';

const GALLERY_ITEMS = [
  {
    image: 'https://picsum.photos/id/1015/900/1200',
    label: 'Languages',
    link: '#tech-stack',
    items: ['Java', 'Python', 'JavaScript', 'C', 'C++'],
  },
  {
    image: 'https://picsum.photos/id/1018/900/1200',
    label: 'Frontend',
    link: '#tech-stack',
    items: ['React.js', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    image: 'https://picsum.photos/id/1043/900/1200',
    label: 'Backend',
    link: '#tech-stack',
    items: ['Node.js', 'Express', 'REST API', 'PHP', 'Flask'],
  },
  {
    image: 'https://picsum.photos/id/1044/900/1200',
    label: 'Tools',
    link: '#tech-stack',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Docker',
      'NumPy',
      'Laravel',
      'LangChain',
      'OpenAI',
      'Google Gemini',
      'MediaPipe',
      'OpenCV',
    ],
  },
  {
    image: 'https://picsum.photos/id/106/900/1200',
    label: 'Databases',
    link: '#tech-stack',
    items: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB'],
  },
];

export default function HomePage() {
  return (
    <ThemeProvider>
      <SiteNav />
      <main className="relative z-10 overflow-x-clip">
        <HeroSection />
        <FeaturedWork />
        <section id="tech-stack" className="section bg-[var(--background)]">
          <div className="content-shell">
            <div className="mb-10">
              <h2 className="sec-head">Ideas in motion.</h2>
            </div>
            <AccordionGallery
              items={GALLERY_ITEMS}
              defaultIndex={2}
              expandRatio={0.52}
              trigger="hover"
            />
          </div>
        </section>
        <MyProfiles />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
        <CurvedLoop
          marqueeText="✦ ARYAN SURYA S"
          shape="line"
          speed={3.6}
          curveAmount={400}
          direction="left"
          fontSize={34}
          fontWeight={700}
          letterSpacing={2}
          separator="✦"
          outline={false}
          scrollBoost={0.2}
          edgeFade={0.6}
          interactive={true}
          pauseOnHover={false}
          separatorColor={null}
          color={null}
        />
      </main>
      <SiteFooter />
    </ThemeProvider>
  );
}

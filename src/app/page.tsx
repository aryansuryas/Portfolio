'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import HeroSection from '@/components/sections/HeroSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import TechStackSection from '@/components/sections/TechStackSection';
import ProfilesSection from '@/components/sections/ProfilesSection/ProfilesSection';
import AchievementsSection from '@/components/sections/AchievementsSection';
import EducationSection from '@/components/sections/EducationSection';
import ContactSection from '@/components/sections/ContactSection';
import CurvedLoop from '@/components/ui/CurvedLoop';

export default function HomePage() {
  return (
    <ThemeProvider>
      <Navbar />
      <main className="relative z-10 overflow-x-clip">
        <HeroSection />
        <ProjectsSection />
        <TechStackSection />
        <ProfilesSection />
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
      <Footer />
    </ThemeProvider>
  );
}

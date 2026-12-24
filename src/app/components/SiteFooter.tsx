'use client';

import React, { useEffect, useState } from 'react';

export default function SiteFooter() {
  const [year, setYear] = useState<number>(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="site-footer relative z-10">
      <div className="content-shell footer-minimal footer-centered">
        <p suppressHydrationWarning>© {year} Aryan Surya S</p>
      </div>
    </footer>
  );
}

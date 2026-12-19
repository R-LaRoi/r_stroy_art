"use client";
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutModal } from './src/components/AboutModal';
import { ArchiveGrid } from './src/components/ArchiveGrid';
import { NavigationHeader } from './src/components/NavigationHeader';
import { VerticalImageStack } from './src/components/VerticalImageStack';
import { WorkLightbox } from './src/components/WorkLightbox';
import {
  ALL_WORKS,
  GRID_WORKS,
  GUARDIANS_STACK_WORKS,
  STACK_WORKS,
  type ArchiveWork,
} from './src/data/archiveWorks';

export default function App() {
  const [selectedWork, setSelectedWork] = useState<ArchiveWork | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [vignetteOpacity, setVignetteOpacity] = useState(1);

  useEffect(() => {
    let rafId = 0;

    const updateVignette = () => {
      const distanceFromBottom =
        document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
      // Fade out bottom dark gradient cleanly when reaching the footer colophon
      const opacity = Math.min(Math.max((distanceFromBottom - 20) / 180, 0), 1);
      setVignetteOpacity(opacity);
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateVignette);
      }
    };

    updateVignette();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-950">
      {/* Component 1: Oversized header that shrinks into a sticky overlay on scroll */}
      <NavigationHeader onAboutClick={() => setAboutOpen(true)} />

      <main>
        {/* Component 2: 3×2 archival grid */}
        <ArchiveGrid works={GRID_WORKS} onSelectWork={setSelectedWork} />

        {/* Component 3: Centered single-column vertical image stack */}
        <VerticalImageStack
          works={STACK_WORKS}
          onSelectWork={setSelectedWork}
          sectionLabel="Thirty Thousand Five Sixty Two"
        />

        <VerticalImageStack
          works={GUARDIANS_STACK_WORKS}
          onSelectWork={setSelectedWork}
          sectionLabel="Guardians"
        />
      </main>

      <footer className="mx-auto max-w-[460px] px-6 sm:px-0 py-14 flex items-center justify-between font-serif text-xs sm:text-[13px] text-neutral-500 border-t border-neutral-200/80 mt-10">
        <span>RACHEL STROY</span>
        <span className="tabular-nums">est. 2020</span>
      </footer>

      {/* Atmospheric bottom fade echoing the editorial template */}
      <div
        aria-hidden="true"
        style={{ opacity: vignetteOpacity }}
        className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-32 sm:h-40 bg-gradient-to-t from-black/75 via-black/22 to-transparent transition-opacity duration-200"
      />

      <WorkLightbox
        works={ALL_WORKS}
        activeWork={selectedWork}
        onClose={() => setSelectedWork(null)}
        onSelectWork={setSelectedWork}
      />

      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
    </div>
  );
}












// import { useState } from "react";
// import LoaderPage from "./src/loader/loadingPage";
// import NavBar from "./src/nav/nav";
// import Hero from "./src/mainBody/hero";
// import MobileHero from "./src/mainBody/MobileHero";
// import useIsMobile from "./src/hooks/useIsMobile";

// export default function Home() {
//   const [navActive, setNavActive] = useState(false);
//   const showNavMenu = () => setNavActive(true);
//   const isMobile = useIsMobile();

//   return (
//     <div className="bg-white">
//       <LoaderPage />
//       <NavBar navActive={navActive} setNavActive={setNavActive} showNavMenu={showNavMenu} />
//       {isMobile ? <MobileHero /> : <Hero />}
//     </div>
//   );
// }

'use client';

import { useEffect, useState } from 'react';

interface NavigationHeaderProps {
  onAboutClick: () => void;
}

const SCROLL_DISTANCE = 260;

/**
 * Sticky overlay header that starts oversized at the top of the page
 * and smoothly shrinks into a compact fixed bar as the user scrolls.
 * Uses `mix-blend-difference` so text stays crisp black on white paper
 * and overlays directly over dark/colored photography when scrolling.
 */
export function NavigationHeader({ onAboutClick }: NavigationHeaderProps) {
  const [progress, setProgress] = useState(0);
  const [isCompactViewport, setIsCompactViewport] = useState(false);

  useEffect(() => {
    const updateViewport = () => {
      setIsCompactViewport(window.innerWidth < 640);
    };
    updateViewport();
    window.addEventListener('resize', updateViewport, { passive: true });
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;

    const updateProgress = () => {
      const scrollY =
        window.scrollY || document.documentElement.scrollTop || 0;
      const raw = Math.min(Math.max(scrollY / SCROLL_DISTANCE, 0), 1);
      // Gentle ease-out curve for the shrink transition
      const eased = reducedMotion ? (raw > 0.25 ? 1 : 0) : 1 - Math.pow(1 - raw, 2.2);
      setProgress(eased);
      rafId = 0;
    };

    const handleScroll = () => {
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Shrink smoothly from oversized hero display to compact fixed overlay wordmark
  const minScale = isCompactViewport ? 0.29 : 0.16;
  const scale = 1 - progress * (1 - minScale);
  const translateY = progress * -1;
  const wordmarkTop = isCompactViewport ? 14 : 12;

  return (
    <>
      <header
        aria-label="Primary navigation"
        className="fixed inset-x-0 top-0 z-40 pointer-events-none text-white mix-blend-difference"
      >
        <div className="relative flex items-center justify-between px-4 sm:px-8 md:px-10 h-14 sm:h-16">
          <button
            type="button"
            onClick={handleScrollTop}
            className="pointer-events-auto font-serif text-[11px] sm:text-[15px] tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-65 transition-opacity duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            est. 2020
          </button>

          <button
            type="button"
            onClick={onAboutClick}
            className="pointer-events-auto font-serif text-[11px] sm:text-[15px] tracking-[0.02em] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-65 transition-opacity duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            About
          </button>
        </div>

        {/* Center oversized stacked masthead animated solely with GPU transform */}
        <div
          style={{
            top: `${wordmarkTop}px`,
            transform: `translate3d(-50%, ${translateY}px, 0) scale(${scale})`,
            transformOrigin: 'top center',
          }}
          className="absolute left-1/2 pointer-events-auto will-change-transform"
        >
          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              handleScrollTop();
            }}
            aria-label="RACHEL STROY — return to top"
            className="block text-center font-display boldonse-regular uppercase text-[clamp(2.85rem,9vw,7.5rem)] leading-[1.05] tracking-[-0.02em] select-none hover:opacity-80 transition-opacity duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-8 focus-visible:outline-white"
          >
            <span className="block whitespace-nowrap">RACHEL</span>
            <span className="block whitespace-nowrap">STROY</span>
          </a>
        </div>
      </header>

      {/* Reserves vertical space beneath the oversized masthead at scroll top */}
      <div
        id="top"
        aria-hidden="true"
        className="w-full h-[clamp(150px,22vw,290px)]"
      />
    </>
  );
}

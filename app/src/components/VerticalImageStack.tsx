import { useState } from 'react';
import type { ArchiveWork } from '../data/archiveWorks';
import { ArchivalPlateSvg } from './ArchivalPlateSvg';

interface VerticalImageStackProps {
  works: ArchiveWork[];
  onSelectWork: (work: ArchiveWork) => void;
}

/**
 * Centered single-column vertical stack of portrait prints reduced by 15%
 * with a crisp small gap between frames and a single caption pinned at the
 * bottom of the viewport until the vertical scroll completes.
 */
export function VerticalImageStack({ works, onSelectWork }: VerticalImageStackProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const featuredCaptionWork = works[0];

  return (
    <section
      aria-label="Portrait print archive"
      className="relative w-full px-6 sm:px-10 pb-12"
    >
      <div className="relative mx-auto w-[85%] sm:w-full max-w-[390px]">
        <div className="flex flex-col gap-1.5">
          {works.map((work, index) => {
            const showImage = Boolean(work.imageSrc) && !failedImages[work.id];

            return (
              <article key={work.id} className="w-full">
                <button
                  type="button"
                  onClick={() => onSelectWork(work)}
                  aria-label={`Inspect plate ${work.plateNumber}: ${work.title}`}
                  className="group relative block w-full overflow-hidden bg-neutral-100 cursor-pointer text-left focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
                >
                  {showImage ? (
                    <img
                      src={work.imageSrc}
                      alt={work.alt}
                      referrerPolicy="no-referrer"
                      loading={index < 2 ? 'eager' : 'lazy'}
                      onError={() => handleImageError(work.id)}
                      className={`block w-full h-auto ${work.cropScale ?? ''} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]`}
                    />
                  ) : (
                    <div className="aspect-[3/4] w-full">
                      <ArchivalPlateSvg
                        variant={work.svgVariant ?? 'umber-study'}
                        className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  )}
                </button>
              </article>
            );
          })}
        </div>

        {/* Single caption pinned at the bottom center of the viewport for the entire vertical stack */}
        {featuredCaptionWork && (
          <div
            aria-hidden="false"
            className="pointer-events-none sticky bottom-0 z-[35] -mt-16 pt-4 pb-5 px-3 text-center"
          >
            <span className="block font-serif text-[12px] leading-snug text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {featuredCaptionWork.medium}, {featuredCaptionWork.year}
            </span>
            <span className="block mt-0.5 font-sans text-[10px] tracking-[0.06em] uppercase leading-tight text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
              {featuredCaptionWork.overlayCaption ?? featuredCaptionWork.title}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

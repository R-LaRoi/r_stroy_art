'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ArchiveWork } from '../data/archiveWorks';
import { ArchivalPlateSvg } from './ArchivalPlateSvg';

function getPreviewSentences(paragraphs: string[]) {
  const sentences = paragraphs.join(' ').match(/[^.!?]+[.!?]+["”']?/g) ?? [];
  return sentences.slice(0, 2).map((sentence) => sentence.trim()).join(' ');
}

interface WorkLightboxProps {
  works: ArchiveWork[];
  activeWork: ArchiveWork | null;
  onClose: () => void;
  onSelectWork: (work: ArchiveWork) => void;
}

export function WorkLightbox({
  works,
  activeWork,
  onClose,
  onSelectWork,
}: WorkLightboxProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [isEssayExpanded, setIsEssayExpanded] = useState(false);

  useEffect(() => {
    setImageFailed(false);
    setIsEssayExpanded(false);
  }, [activeWork?.id]);

  useEffect(() => {
    if (!activeWork) return;

    const currentIndex = works.findIndex((item) => item.id === activeWork.id);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectWork(works[(currentIndex + 1) % works.length]);
      } else if (event.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectWork(works[(currentIndex - 1 + works.length) % works.length]);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeWork, works, onClose, onSelectWork]);

  if (!activeWork) return null;

  const currentIndex = works.findIndex((item) => item.id === activeWork.id);
  const handlePrev = () => {
    onSelectWork(works[(currentIndex - 1 + works.length) % works.length]);
  };
  const handleNext = () => {
    onSelectWork(works[(currentIndex + 1) % works.length]);
  };

  const showImage = Boolean(activeWork.imageSrc) && !imageFailed;
  const essay = activeWork.essay;
  const imageMaxHeightClass = isEssayExpanded
    ? 'max-h-[42vh] sm:max-h-[48vh]'
    : 'max-h-[56vh] sm:max-h-[62vh]';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${activeWork.plateNumber}: ${activeWork.title}`}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-white/98 text-neutral-950 p-5 sm:p-8 md:p-10"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex shrink-0 items-center justify-between gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="text-sm tracking-[0.02em] text-neutral-600 tabular-nums">
          <span>Image {activeWork.plateNumber}</span>
          <span className="mx-2 text-neutral-300" aria-hidden="true">
            /
          </span>
          <span>{String(works.length).padStart(2, '0')}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close artwork viewer"
          className="flex items-center gap-2 py-2 px-3 text-sm text-neutral-800 hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-neutral-900"
        >
          <span>Close</span>
          <X className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>

      {/* Artwork frame */}
      <div
        className="relative flex-1 min-h-0 flex items-center justify-center py-2"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          className="hidden sm:flex items-center justify-center h-11 w-11 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer mr-4 md:mr-10 shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-neutral-900"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.4} />
        </button>

        <div
          className={`relative h-full w-full overflow-hidden bg-white flex items-center justify-center ${activeWork.section === 'grid'
            ? `max-w-[520px] ${imageMaxHeightClass}`
            : `max-w-[680px] ${imageMaxHeightClass}`
            }`}
        >
          {showImage ? (
            <img
              src={activeWork.imageSrc}
              alt={activeWork.alt}
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
              className={
                activeWork.section === 'grid'
                  ? 'max-h-full w-auto max-w-full object-contain mix-blend-multiply'
                  : `max-h-full w-auto max-w-full object-contain ${activeWork.cropScale ?? ''}`
              }
            />
          ) : (
            <div className="w-full max-w-[440px] max-h-full aspect-[3/4]">
              <ArchivalPlateSvg
                variant={activeWork.svgVariant ?? 'draped-portrait'}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          className="hidden sm:flex items-center justify-center h-11 w-11 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer ml-4 md:ml-10 shrink-0 focus-visible:outline focus-visible:outline-1 focus-visible:outline-neutral-900"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.4} />
        </button>
      </div>

      {/* Archival colophon */}
      <div
        className="relative z-10 mx-auto w-full max-w-[720px] shrink-0 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-neutral-200 pt-4"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="max-w-md">
          <h2 className="font-display text-lg sm:text-xl tracking-[0.02em] text-neutral-950">
            {activeWork.title}
          </h2>
          <p className="mt-1 text-sm sm:text-[15px] leading-relaxed text-neutral-600">
            {activeWork.note}
          </p>
          {essay?.length ? (
            <div className="mt-3">
              {isEssayExpanded ? (
                <>
                  <div className="max-h-[26vh] sm:max-h-[28vh] overflow-y-auto overscroll-contain pr-2 space-y-2.5 font-serif text-[12px] sm:text-[13px] leading-[1.55] text-neutral-700">
                    {essay.map((paragraph, index) => (
                      <p key={index}>{paragraph}</p>
                    ))}
                  </div>
                  <button
                    type="button"
                    aria-expanded={isEssayExpanded}
                    onClick={() => setIsEssayExpanded(false)}
                    className="mt-2 font-sans text-[10px] tracking-[0.05em] uppercase underline underline-offset-2"
                  >
                    Read less
                  </button>
                </>
              ) : (
                <p className="font-serif text-[12px] sm:text-[13px] leading-[1.55] text-neutral-700">
                  {getPreviewSentences(essay)}{' '}
                  <button
                    type="button"
                    aria-expanded={isEssayExpanded}
                    onClick={() => setIsEssayExpanded(true)}
                    className="font-sans text-[10px] tracking-[0.05em] uppercase underline underline-offset-2"
                  >
                    Read more
                  </button>
                </p>
              )}
            </div>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-[13px] text-neutral-500 tabular-nums shrink-0">
          <span>{activeWork.year}</span>
          <span aria-hidden="true">·</span>
          <span>{activeWork.dimensions}</span>
          <span aria-hidden="true">·</span>
          <span>{activeWork.edition}</span>
        </div>

        {/* Mobile navigation */}
        <div className="flex sm:hidden items-center justify-between pt-1">
          <button
            type="button"
            onClick={handlePrev}
            className="flex items-center gap-1 py-2 pr-4 text-sm text-neutral-800"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.4} />
            Previous
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center gap-1 py-2 pl-4 text-sm text-neutral-800"
          >
            Next
            <ChevronRight className="h-4 w-4" strokeWidth={1.4} />
          </button>
        </div>
      </div>
    </div>
  );
}

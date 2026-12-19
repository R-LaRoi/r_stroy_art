import { useEffect, useRef, useState } from 'react';
import type { ArchiveWork } from '../data/archiveWorks';
import { ArchivalPlateSvg } from './ArchivalPlateSvg';

interface ArchiveGridProps {
  works: ArchiveWork[];
  onSelectWork: (work: ArchiveWork) => void;
  paused?: boolean;
}

/**
 * Staggered rotation pattern: each calm interval rotates 2 or 3 tiles at a time
 * (never all 6 simultaneously) so all 6 images remain visible without duplicates.
 */
const ROTATION_GROUPS: number[][] = [
  [0, 3, 4],
  [1, 5],
  [0, 2, 5],
  [2, 3],
  [1, 4, 5],
  [0, 4],
];

const ROTATION_INTERVAL_MS = 2000;

interface GridTileProps {
  works: ArchiveWork[];
  activeWork: ArchiveWork;
  onSelect: (work: ArchiveWork) => void;
  failedImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onImageLoad: (id: string) => void;
}

/**
 * Keeps all tile image layers permanently mounted and decoded so swapping
 * NEVER flashes blank: the previous image stays solid underneath while the
 * incoming image dissolves gently on top.
 */
function GridTile({
  works,
  activeWork,
  onSelect,
  failedImages,
  onImageError,
  onImageLoad,
}: GridTileProps) {
  const activeFailed = !activeWork.imageSrc || Boolean(failedImages[activeWork.id]);

  return (
    <button
      type="button"
      onClick={() => onSelect(activeWork)}
      aria-label={`Open plate ${activeWork.plateNumber}: ${activeWork.title}`}
      className="group relative aspect-square w-full overflow-hidden bg-neutral-100 cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
    >
      <div className="relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
        {works.map((item) => {
          if (!item.imageSrc || failedImages[item.id]) return null;

          const isActive = item.id === activeWork.id;

          return (
            <img
              key={item.id}
              src={item.imageSrc}
              alt={isActive ? item.alt : ''}
              aria-hidden={!isActive}
              referrerPolicy="no-referrer"
              loading="eager"
              decoding="async"
              onLoad={() => onImageLoad(item.id)}
              onError={() => onImageError(item.id)}
              className={`absolute inset-0 h-full w-full object-cover object-center ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
            />
          );
        })}
      </div>

      {activeFailed && (
        <div className="absolute inset-0 z-20">
          <ArchivalPlateSvg
            variant={activeWork.svgVariant ?? 'draped-portrait'}
            className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        </div>
      )}

      <span className="sr-only">
        {activeWork.title} ({activeWork.year})
      </span>
    </button>
  );
}

/**
 * Centered 3×2 archival grid displaying tall images cropped cleanly to squares.
 * Rotates 2–3 tiles every ~3.2s with a slow, seamless crossfade over the old image.
 */
export function ArchiveGrid({ works, onSelectWork, paused = false }: ArchiveGridProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [slotOrder, setSlotOrder] = useState<number[]>(() => works.map((_, index) => index));
  const [isHovered, setIsHovered] = useState(false);
  const stepRef = useRef(0);

  useEffect(() => {
    setSlotOrder(works.map((_, index) => index));
    stepRef.current = 0;
  }, [works]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (paused || isHovered || works.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Wait until all valid images have decoded once so rotations never show a blank tile
    const readyToRotate = works.every(
      (item) => !item.imageSrc || loadedImages[item.id] || failedImages[item.id]
    );
    if (!readyToRotate) return;

    const timer = window.setInterval(() => {
      const group = ROTATION_GROUPS[stepRef.current % ROTATION_GROUPS.length];
      stepRef.current += 1;

      setSlotOrder((prev) => {
        if (group.some((slot) => slot >= prev.length)) return prev;
        const next = [...prev];
        const firstValue = prev[group[0]];
        for (let i = 0; i < group.length - 1; i += 1) {
          next[group[i]] = prev[group[i + 1]];
        }
        next[group[group.length - 1]] = firstValue;
        return next;
      });
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, isHovered, works, loadedImages, failedImages]);

  return (
    <section
      aria-label="Selected studies grid"
      className="w-full px-6 sm:px-10 pt-4 sm:pt-8 pb-20 sm:pb-28 md:pb-32"
    >
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="mx-auto max-w-[780px] grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-7 md:gap-8"
      >
        {slotOrder.map((workIndex, slotIndex) => {
          const activeWork = works[workIndex];
          if (!activeWork) return null;

          return (
            <GridTile
              key={`slot-${slotIndex}`}
              works={works}
              activeWork={activeWork}
              onSelect={onSelectWork}
              failedImages={failedImages}
              onImageError={handleImageError}
              onImageLoad={handleImageLoad}
            />
          );
        })}
      </div>
    </section>
  );
}

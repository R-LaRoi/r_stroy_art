import { useEffect, useMemo, useState } from 'react';
import type { ArchiveWork } from '../data/archiveWorks';
import { ArchivalPlateSvg } from './ArchivalPlateSvg';

interface ArchiveGridProps {
  works: ArchiveWork[];
  onSelectWork: (work: ArchiveWork) => void;
  paused?: boolean;
}

const GRID_TILE_COUNT = 9;
const ROTATION_INTERVAL_MS = 1000;

function getUniqueWorkIndices(works: ArchiveWork[]) {
  const seenImages = new Set<string>();

  return works.reduce<number[]>((indices, work, index) => {
    const imageKey = work.imageSrc ?? work.id;
    if (seenImages.has(imageKey)) return indices;

    seenImages.add(imageKey);
    indices.push(index);
    return indices;
  }, []);
}

function shuffle<T>(items: T[]) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function findReplacementOrder(
  slots: number[],
  slotOrder: number[],
  candidates: number[],
  position = 0,
): number[] | null {
  if (position === slots.length) return [];

  for (const candidate of shuffle(candidates)) {
    if (candidate === slotOrder[slots[position]]) continue;

    const remaining = candidates.filter((index) => index !== candidate);
    const rest = findReplacementOrder(slots, slotOrder, remaining, position + 1);
    if (rest) return [candidate, ...rest];
  }

  return null;
}

function getNextSlotOrder(slotOrder: number[], uniqueWorkIndices: number[]) {
  const updateCount = Math.min(2 + Math.floor(Math.random() * 2), slotOrder.length);
  const slots = shuffle(slotOrder.map((_, index) => index)).slice(0, updateCount);
  const selectedSlots = new Set(slots);
  const retainedWorks = new Set(
    slotOrder.filter((_, index) => !selectedSlots.has(index)),
  );
  const candidates = uniqueWorkIndices.filter((index) => !retainedWorks.has(index));
  const replacements = findReplacementOrder(slots, slotOrder, candidates);

  if (!replacements) return slotOrder;

  const nextOrder = [...slotOrder];
  slots.forEach((slot, index) => {
    nextOrder[slot] = replacements[index];
  });
  return nextOrder;
}

interface GridTileProps {
  works: ArchiveWork[];
  activeWork: ArchiveWork;
  onSelect: (work: ArchiveWork) => void;
  failedImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onImageLoad: (id: string) => void;
}

/** Keeps all tile image layers mounted so image changes use already-loaded layers. */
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

export function ArchiveGrid({ works, onSelectWork, paused = false }: ArchiveGridProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const uniqueWorkIndices = useMemo(() => getUniqueWorkIndices(works), [works]);
  const [slotOrder, setSlotOrder] = useState<number[]>(() =>
    uniqueWorkIndices.slice(0, GRID_TILE_COUNT),
  );
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    setSlotOrder(uniqueWorkIndices.slice(0, GRID_TILE_COUNT));
  }, [uniqueWorkIndices]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (paused || isHovered || uniqueWorkIndices.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Wait until all valid images have decoded once so rotations never show a blank tile
    const readyToRotate = uniqueWorkIndices.every((index) => {
      const item = works[index];
      return !item.imageSrc || loadedImages[item.id] || failedImages[item.id];
    });
    if (!readyToRotate) return;

    const timer = window.setInterval(() => {
      setSlotOrder((previous) => getNextSlotOrder(previous, uniqueWorkIndices));
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, isHovered, works, uniqueWorkIndices, loadedImages, failedImages]);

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

'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ArchiveWork } from '../data/archiveWorks';
import { ArchivalPlateSvg } from './ArchivalPlateSvg';

interface ArchiveGridProps {
  works: ArchiveWork[];
  onSelectWork: (work: ArchiveWork) => void;
  paused?: boolean;
}

const VISIBLE_TILE_COUNT = 6;
const ROTATION_INTERVAL_MS = 2000;
const ROTATION_GROUPS: number[][] = [
  [0, 3, 4],
  [1, 5],
  [0, 2, 5],
  [2, 3],
  [1, 4, 5],
  [0, 4],
];

interface GridTileProps {
  pool: ArchiveWork[];
  activeWork: ArchiveWork;
  onSelect: (work: ArchiveWork) => void;
  failedImages: Record<string, boolean>;
  onImageError: (id: string) => void;
  onImageLoad: (id: string) => void;
}

/** Keeps all tile image layers mounted so image changes use already-loaded layers. */
function GridTile({
  pool,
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
        {pool.map((item) => {
          const isActive = item.id === activeWork.id;

          return (
            <img
              key={item.id}
              src={item.imageSrc}
              alt={isActive ? item.alt : ''}
              aria-hidden={!isActive}
              referrerPolicy="no-referrer"
              ref={(element) => {
                if (element?.complete && element.naturalWidth > 0) {
                  onImageLoad(item.id);
                }
              }}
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
  const pool = useMemo(() => works.slice(0, VISIBLE_TILE_COUNT), [works]);
  const [slotOrder, setSlotOrder] = useState<number[]>(() =>
    pool.map((_, index) => index),
  );
  const [isHovered, setIsHovered] = useState(false);
  const stepRef = useRef(0);

  useEffect(() => {
    setSlotOrder(pool.map((_, index) => index));
    stepRef.current = 0;
  }, [pool]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  const handleImageLoad = (id: string) => {
    setLoadedImages((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  useEffect(() => {
    if (paused || isHovered || pool.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Wait until all valid images have decoded once so rotations never show a blank tile
    const readyToRotate = pool.every((item) => {
      return !item.imageSrc || loadedImages[item.id] || failedImages[item.id];
    });
    if (!readyToRotate) return;

    const timer = window.setInterval(() => {
      const group = ROTATION_GROUPS[stepRef.current % ROTATION_GROUPS.length];
      stepRef.current += 1;

      setSlotOrder((previous) => {
        if (group.some((slot) => slot >= previous.length)) return previous;

        const next = [...previous];
        const firstValue = previous[group[0]];
        for (let index = 0; index < group.length - 1; index += 1) {
          next[group[index]] = previous[group[index + 1]];
        }
        next[group[group.length - 1]] = firstValue;
        return next;
      });
    }, ROTATION_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [paused, isHovered, pool, loadedImages, failedImages]);

  return (
    <section
      aria-label="Selected studies grid"
      className="w-full px-5 sm:px-10 pt-4 sm:pt-8 pb-20 sm:pb-28 md:pb-32"
    >
      <div
        onMouseEnter={() => {
          if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
            setIsHovered(true);
          }
        }}
        onMouseLeave={() => setIsHovered(false)}
        className="mx-auto max-w-[780px] grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-7 md:gap-8"
      >
        {slotOrder.map((workIndex, slotIndex) => {
          const activeWork = pool[workIndex];
          if (!activeWork) return null;

          return (
            <GridTile
              key={`slot-${slotIndex}`}
              pool={pool}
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

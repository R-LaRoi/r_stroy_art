import { useEffect } from 'react';
import { X } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-5 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[500px] bg-white text-neutral-950 p-6 sm:p-10 md:p-11"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-serif text-[11px] sm:text-xs tracking-[0.08em] uppercase text-neutral-500">
              Established 2020
            </p>
            <h2
              id="about-heading"
              className="mt-1.5 font-display boldonse-regular text-lg sm:text-2xl leading-[1.15] tracking-[0.01em] text-neutral-950"
            >
              RACHEL STROY
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close about dialog"
            className="p-2 -mr-2 -mt-2 text-neutral-600 hover:text-neutral-950 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-neutral-900"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-6 space-y-3.5 font-serif text-[15px] sm:text-[16px] leading-[1.6] text-neutral-700">
          <p>
            Rachel Stroy&apos;s practice stems from deep, steady gazes into the
            invisible spaces of urban and rural African-Americana. Stroy creates
            an aesthetic vernacular for forgotten black life and nuance
            complicated storied pasts of incarceration, injustice, and
            displacement.
          </p>
          <p>
            Her current body of work, Thirty Thousand Five Sixty-Two, is
            composed of 30 large scale drawings depicting black men of various
            ages, disfigured by varying states of incarceration and
            imprisonment.
          </p>
        </div>

        <div className="mt-7 pt-5 border-t border-neutral-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 font-serif text-[13px] sm:text-sm text-neutral-600">
          <span>New York &amp; New York· By appointment</span>
          <a
            href="mailto:contact@rachelstroy.com"
            className="text-neutral-950 underline underline-offset-4 decoration-neutral-300 hover:decoration-neutral-950 transition-colors"
          >
            contact@rachelstroy.com
          </a>
        </div>
      </div>
    </div>
  );
}

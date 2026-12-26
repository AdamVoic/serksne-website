import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/services';

interface LightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onChange: (nextIndex: number) => void;
}

export function Lightbox({ items, activeIndex, onClose, onChange }: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const current = items[activeIndex];

  useEffect(() => {
    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChange((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onChange((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, items.length, onChange, onClose]);

  if (!current) return null;

  const goPrev = () => onChange((activeIndex - 1 + items.length) % items.length);
  const goNext = () => onChange((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#111D2C]/96 backdrop-blur-sm text-[#F7F5F0]"
      role="dialog"
      aria-modal="true"
      aria-label={`Galerijos nuotrauka: ${current.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (delta > 50) goPrev();
        if (delta < -50) goNext();
        touchStartX.current = null;
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 sm:px-8 py-4 border-b border-[#F7F5F0]/10">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[#C8C3B8] tabular-nums">
          <span>
            {activeIndex + 1} / {items.length}
          </span>
          <span aria-hidden="true">·</span>
          <span>{current.category}</span>
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti peržiūrą"
          className="inline-flex h-10 w-10 items-center justify-center border border-[#F7F5F0]/25 text-[#F7F5F0] transition-colors hover:border-[#B68B68] hover:text-[#B68B68]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>
      </div>

      {/* Main Media Area */}
      <div className="relative flex flex-1 items-center justify-center px-4 sm:px-16 py-6 min-h-0">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Ankstesnė nuotrauka"
          className="hidden sm:inline-flex absolute left-4 lg:left-8 h-12 w-12 items-center justify-center border border-[#F7F5F0]/20 bg-[#18283B]/70 text-[#F7F5F0] transition-colors hover:border-[#B68B68] hover:text-[#B68B68]"
        >
          <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
        </button>

        <figure className="flex max-h-full max-w-5xl flex-col items-center">
          <div className="relative overflow-hidden bg-[#18283B] max-h-[68vh] w-full flex items-center justify-center">
            <img
              src={current.image.src}
              alt={current.image.alt}
              referrerPolicy="no-referrer"
              style={{ objectPosition: current.objectPosition ?? 'center center' }}
              className={`max-h-[68vh] w-auto max-w-full object-contain ${
                current.detailZoom ? 'scale-105' : ''
              }`}
            />
          </div>
          <figcaption className="mt-4 max-w-2xl text-center px-2">
            <h3 className="text-base sm:text-lg font-semibold text-[#F7F5F0]">
              {current.title}
            </h3>
            <p className="mt-1 text-sm text-[#C8C3B8] leading-relaxed">
              {current.caption}
            </p>
            <p className="mt-1.5 text-xs text-[#B68B68]">
              Iliustracinė nuotrauka
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Kita nuotrauka"
          className="hidden sm:inline-flex absolute right-4 lg:right-8 h-12 w-12 items-center justify-center border border-[#F7F5F0]/20 bg-[#18283B]/70 text-[#F7F5F0] transition-colors hover:border-[#B68B68] hover:text-[#B68B68]"
        >
          <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
        </button>
      </div>

      {/* Mobile bottom controls */}
      <div className="flex sm:hidden items-center justify-between px-6 py-4 border-t border-[#F7F5F0]/10">
        <button
          type="button"
          onClick={goPrev}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F5F0]/25 px-4 text-sm text-[#F7F5F0]"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Ankstesnė</span>
        </button>
        <button
          type="button"
          onClick={goNext}
          className="inline-flex min-h-[44px] items-center gap-2 border border-[#F7F5F0]/25 px-4 text-sm text-[#F7F5F0]"
        >
          <span>Kita</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

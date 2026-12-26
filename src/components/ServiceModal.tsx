import { useEffect, useRef } from 'react';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import type { MainService } from '../data/services';
import { BUSINESS } from '../data/business';
import { SafeImage } from './SafeImage';

interface ServiceModalProps {
  service: MainService;
  onClose: () => void;
}

export function ServiceModal({ service, onClose }: ServiceModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111D2C]/75 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] text-[#262B30] border border-[#E4DFD5]">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos aprašymą"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center bg-[#18283B]/85 text-[#F7F5F0] transition-colors hover:bg-[#18283B]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <SafeImage
          src={service.image.src}
          alt={service.image.alt}
          className="aspect-[16/9] w-full"
          showIllustrativeLabel
        />

        <div className="p-6 sm:p-9">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#9B714F]">
            {service.number} · {service.categoryLabel}
          </p>
          <h3
            id="service-modal-title"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#18283B]"
          >
            {service.title}
          </h3>
          <p className="mt-4 text-[15px] leading-relaxed text-[#262B30]">
            {service.description}
          </p>

          <ul className="mt-6 space-y-3 border-t border-[#E4DFD5] pt-5">
            {service.details.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-[#262B30]">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B68B68]" strokeWidth={2} />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-5 border-t border-[#E4DFD5] pt-4 text-xs leading-relaxed text-[#5A626A]">
            {service.note}
          </p>

          <div className="mt-7 flex flex-col sm:flex-row gap-3">
            <a
              href={service.sectionHref}
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#18283B] px-6 py-2.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
            >
              <span>Eiti į skyrių</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
            <a
              href={BUSINESS.phones[0].href}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#18283B]/25 px-6 py-2.5 text-sm font-semibold text-[#18283B] tabular-nums transition-colors hover:border-[#18283B]"
            >
              <Phone className="h-4 w-4 text-[#B68B68]" strokeWidth={1.75} />
              <span>{BUSINESS.phones[0].display}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowRight } from 'lucide-react';
import { MAIN_SERVICES, type MainService } from '../data/services';
import { SafeImage } from '../components/SafeImage';

interface ServicesOverviewSectionProps {
  onSelectService: (service: MainService) => void;
}

export function ServicesOverviewSection({ onSelectService }: ServicesOverviewSectionProps) {
  return (
    <section
      id="paslaugos"
      aria-labelledby="services-heading"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between pb-12 border-b border-[#E4DFD5]">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Veiklos sritys
            </p>
            <h2
              id="services-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Mūsų paslaugos
            </h2>
          </div>
          <p className="max-w-[46ch] text-[15px] leading-[1.65] text-[#5A626A]">
            Keturios pagrindinės veiklos kryptys, pritaikytos tiek privatiems klientams, tiek
            įmonėms Kaune.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
          {MAIN_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col bg-[#FFFFFF] border border-[#E4DFD5] transition-colors hover:border-[#B68B68]/70"
            >
              <button
                type="button"
                onClick={() => onSelectService(service)}
                className="relative block w-full overflow-hidden text-left focus-visible:outline-offset-[-2px]"
                aria-label={`Peržiūrėti išsamesnę informaciją: ${service.title}`}
              >
                <SafeImage
                  src={service.image.src}
                  alt={service.image.alt}
                  className="aspect-[16/10] w-full"
                  imgClassName="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  showIllustrativeLabel
                />
              </button>

              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-[12px] font-medium tracking-[0.12em] uppercase text-[#9B714F] tabular-nums">
                  {service.number} · {service.categoryLabel}
                </p>

                <h3 className="mt-2.5 text-[22px] sm:text-[24px] font-semibold leading-[1.25] tracking-[-0.015em] text-[#18283B]">
                  {service.title}
                </h3>

                <p className="mt-3 flex-1 text-[15px] leading-[1.65] text-[#5A626A]">
                  {service.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E4DFD5] pt-5">
                  <a
                    href={service.sectionHref}
                    className="inline-flex min-h-[40px] items-center gap-2 text-[13.5px] font-semibold text-[#18283B] transition-colors hover:text-[#9B714F]"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.85}
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex min-h-[40px] items-center text-[13px] font-medium text-[#5A626A] underline underline-offset-4 decoration-[#E4DFD5] transition-colors hover:text-[#18283B] hover:decoration-[#B68B68]"
                  >
                    Trumpa apžvalga
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

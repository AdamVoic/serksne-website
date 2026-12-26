import { useState } from 'react';
import { ArrowRight, ChevronDown, Info, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { TAILORING_SERVICES } from '../data/services';
import { SafeImage } from '../components/SafeImage';

export function TailoringSection() {
  const [expandedId, setExpandedId] = useState<string>(TAILORING_SERVICES[0].id);

  return (
    <section
      id="siuvykla"
      aria-labelledby="tailoring-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-t border-[#E4DFD5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Left Editorial Visual Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Siuvykla Kaune
            </p>
            <h2
              id="tailoring-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Siuvykla ir drabužių taisymas Kaune
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-[#5A626A]">
              Atliekame įvairaus sudėtingumo kasdienių, klasikinių, viršutinių, odinių ir
              kailinių drabužių taisymo bei siuvimo darbus. Kiekvienas gaminys įvertinamas
              atsižvelgiant į jo medžiagą ir konstrukciją.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <SafeImage
                src={MEDIA.tailoringCraft.src}
                alt={MEDIA.tailoringCraft.alt}
                className="aspect-[4/3] w-full"
                showIllustrativeLabel
              />
              <SafeImage
                src={MEDIA.leatherFurCraft.src}
                alt={MEDIA.leatherFurCraft.alt}
                className="aspect-[16/10] w-full"
                showIllustrativeLabel
              />
            </div>

            <div className="mt-6 flex items-start gap-3 border border-[#E4DFD5] bg-[#F7F5F0] p-4 sm:p-5">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9B714F]" strokeWidth={1.85} />
              <p className="text-[13px] leading-[1.6] text-[#262B30]">
                Paslaugų kaina ir terminas priklauso nuo drabužio medžiagos, būklės bei
                darbų sudėtingumo. Tikslią kainą patiksliname įvertinę gaminį vietoje
                arba susisiekus telefonu.
              </p>
            </div>
          </div>

          {/* Right Structured Tailoring Services Ledger */}
          <div className="lg:col-span-7">
            <div className="border-t border-[#18283B]/20">
              {TAILORING_SERVICES.map((item, idx) => {
                const isOpen = expandedId === item.id;
                const panelId = `tailoring-panel-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className="border-b border-[#E4DFD5]"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full min-h-[68px] items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#9B714F]"
                    >
                      <div className="flex items-baseline gap-4 min-w-0">
                        <span className="text-[12px] font-semibold tracking-wider text-[#9B714F] tabular-nums shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#18283B] leading-snug">
                          {item.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#18283B]/70 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#9B714F]' : ''
                        }`}
                        strokeWidth={1.75}
                      />
                    </button>

                    {isOpen && (
                      <div id={panelId} className="pb-6 pl-0 sm:pl-9 pr-2 space-y-4">
                        <p className="text-[15px] leading-[1.65] text-[#5A626A] max-w-[60ch]">
                          {item.description}
                        </p>

                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#18283B]/70">
                            Galimų darbų pavyzdžiai
                          </p>
                          <ul className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                            {item.examples.map((ex) => (
                              <li
                                key={ex}
                                className="flex items-center gap-2.5 text-[14px] text-[#262B30]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1 w-1 shrink-0 bg-[#B68B68]"
                                />
                                <span>{ex}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-2 flex flex-wrap items-center gap-4">
                          <a
                            href="#kontaktai"
                            className="inline-flex min-h-[40px] items-center gap-2 bg-[#18283B] px-5 py-2 text-[13px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
                          >
                            <span>Teirautis dėl šios paslaugos</span>
                            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.85} />
                          </a>
                          <a
                            href={BUSINESS.phones[0].href}
                            className="inline-flex min-h-[40px] items-center gap-2 text-[13px] font-medium text-[#18283B] tabular-nums transition-colors hover:text-[#9B714F]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#B68B68]" strokeWidth={1.85} />
                            <span>{BUSINESS.phones[0].display}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-[#EFECE5] px-6 py-5 border border-[#E4DFD5]">
              <div>
                <p className="text-[14px] font-semibold text-[#18283B]">
                  Reikia patarimo dėl konkretaus drabužio?
                </p>
                <p className="mt-0.5 text-[13px] text-[#5A626A]">
                  Apsilankykite {BUSINESS.address.short} · {BUSINESS.openingHours.weekdays}
                </p>
              </div>
              <a
                href="#kontaktai"
                className="inline-flex min-h-[42px] items-center justify-center border border-[#18283B] px-5 py-2 text-[13px] font-semibold text-[#18283B] whitespace-nowrap transition-colors hover:bg-[#18283B] hover:text-[#F7F5F0]"
              >
                Susisiekti su siuvykla
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

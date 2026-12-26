import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { SafeImage } from '../components/SafeImage';

export function LombardRentalSection() {
  return (
    <>
      {/* Lombard Section */}
      <section
        id="lombardas"
        aria-labelledby="lombard-heading"
        className="bg-[#18283B] py-20 sm:py-24 lg:py-28 text-[#F7F5F0]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D6B496]">
                Konfidencialus aptarnavimas
              </p>
              <h2
                id="lombard-heading"
                className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F7F5F0]"
              >
                Lombardo paslaugos
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#DDD9D0] max-w-[56ch]">
                Dėl aktualios informacijos apie lombardo paslaugas, priėmimo tvarką ir
                individualias sąlygas prašome susisiekti tiesiogiai su įmonės darbuotojais.
              </p>
              <p className="mt-4 text-[14px] leading-[1.65] text-[#C8C3B8] max-w-[54ch]">
                Konsultacijos teikiamos darbo dienomis nuo 08:00 iki 17:00 val. telefonu,
                el. paštu arba atvykus į {BUSINESS.address.short}.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap gap-3">
                <a
                  href={BUSINESS.phones[0].href}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#B68B68] px-6 py-2.5 text-[14px] font-semibold text-[#111D2C] transition-colors hover:bg-[#c89e7c]"
                >
                  <Phone className="h-4 w-4" strokeWidth={1.85} />
                  <span>Skambinti</span>
                </a>
                <a
                  href={BUSINESS.emailHref}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#F7F5F0]/35 px-6 py-2.5 text-[14px] font-medium text-[#F7F5F0] transition-colors hover:border-[#F7F5F0]"
                >
                  <Mail className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                  <span>Rašyti el. paštu</span>
                </a>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 border border-[#F7F5F0]/20 px-6 py-2.5 text-[14px] font-medium text-[#E4DFD5] transition-colors hover:border-[#B68B68] hover:text-[#F7F5F0]"
                >
                  <MapPin className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                  <span>Gauti maršrutą</span>
                </a>
              </div>

              <div className="mt-8 pt-6 border-t border-[#F7F5F0]/14 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-[#C8C3B8] tabular-nums">
                <span>{BUSINESS.phones[0].display}</span>
                <span>{BUSINESS.phones[1].display}</span>
                <span>{BUSINESS.email}</span>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <SafeImage
                src={MEDIA.pawnshopCounter.src}
                alt={MEDIA.pawnshopCounter.alt}
                className="aspect-[4/3] w-full border border-[#F7F5F0]/10"
                showIllustrativeLabel
              />
            </div>
          </div>
        </div>
      </section>

      {/* Rental Section */}
      <section
        id="nuoma"
        aria-labelledby="rental-heading"
        className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-28 border-b border-[#E4DFD5]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <SafeImage
                src={MEDIA.rentalInterior.src}
                alt={MEDIA.rentalInterior.alt}
                className="aspect-[16/10] w-full"
                showIllustrativeLabel
                illustrativeText="Iliustracinė interjero nuotrauka"
              />
            </div>

            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
                Nuomos galimybės
              </p>
              <h2
                id="rental-heading"
                className="mt-3 text-[clamp(1.85rem,3vw,2.5rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
              >
                Apgyvendinimas ir patalpų nuoma
              </h2>
              <p className="mt-5 text-[15.5px] leading-[1.7] text-[#5A626A]">
                Informacija apie apgyvendinimo ar patalpų nuomos galimybes, prieinamumą ir
                nuomos sąlygas aptariama tiesiogiai su įmone.
              </p>
              <p className="mt-4 text-[13.5px] leading-[1.65] text-[#5A626A]">
                Pateiktos patalpų nuotraukos yra iliustracinės – kol bus pridėtos tikros
                objektų nuotraukos, detalią informaciją pateiksime užklausos metu.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#kontaktai"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#18283B] px-7 py-2.5 text-[14px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
                >
                  <span>Teirautis dėl nuomos</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.85} />
                </a>
                <a
                  href={BUSINESS.phones[0].href}
                  className="inline-flex min-h-[46px] items-center gap-2 text-[14px] font-medium text-[#18283B] tabular-nums transition-colors hover:text-[#9B714F]"
                >
                  <Phone className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                  <span>{BUSINESS.phones[0].display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

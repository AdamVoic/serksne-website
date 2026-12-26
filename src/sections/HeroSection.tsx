import { ArrowDownRight, Clock, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';

export function HeroSection() {
  return (
    <section
      id="pradzia"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100svh-68px)] lg:min-h-[680px] lg:max-h-[820px] flex-col justify-between overflow-hidden bg-[#18283B]"
    >
      {/* Background Editorial Photograph */}
      <img
        src={MEDIA.heroWorkshop.src}
        alt={MEDIA.heroWorkshop.alt}
        loading="eager"
        decoding="sync"
        referrerPolicy="no-referrer"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[65%_28%]"
      />

      {/* Measured Navy Scrim ensuring WCAG AA contrast */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#111D2C]/92 via-[#18283B]/78 to-[#18283B]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#111D2C]/80 via-transparent to-[#111D2C]/25"
      />

      {/* Main Hero Copy */}
      <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-[12px] font-semibold tracking-[0.2em] uppercase text-[#D6B496]">
            UAB Šerkšnė · Kaunas
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-sans text-[clamp(2.15rem,4.5vw,3.65rem)] font-semibold leading-[1.09] tracking-[-0.02em] text-[#F7F5F0]"
          >
            Siuvimo meistrystė ir patikimos paslaugos nuo{' '}
            <span className="font-serif italic font-medium tracking-[-0.01em] text-[#E6D5C3]">
              1992 metų
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[15.5px] sm:text-[17px] leading-[1.65] text-[#E7E3DB]">
            Šerkšnė – Kaune veikianti įmonė, teikianti drabužių taisymo, siuvimo,
            lombardo ir patalpų nuomos paslaugas. Atraskite jums reikalingą sprendimą.
          </p>

          <div className="mt-9 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
            <a
              href="#paslaugos"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#B68B68] px-7 py-3 text-[14px] font-semibold tracking-wide text-[#111D2C] transition-colors hover:bg-[#c89e7c]"
            >
              <span>Peržiūrėti paslaugas</span>
              <ArrowDownRight className="h-4 w-4" strokeWidth={2} />
            </a>
            <a
              href="#kontaktai"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#F7F5F0]/45 bg-[#18283B]/35 px-7 py-3 text-[14px] font-medium tracking-wide text-[#F7F5F0] backdrop-blur-[2px] transition-colors hover:border-[#F7F5F0] hover:bg-[#18283B]/65"
            >
              Susisiekti su mumis
            </a>
          </div>
        </div>
      </div>

      {/* Calm Bottom Metadata Rail */}
      <div className="border-t border-[#F7F5F0]/16 bg-[#111D2C]/55 backdrop-blur-[3px]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 text-[13px] text-[#E4DFD5]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={BUSINESS.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-[#F7F5F0]"
            >
              <MapPin className="h-4 w-4 text-[#B68B68]" strokeWidth={1.75} />
              <span>{BUSINESS.address.short}</span>
            </a>
            <span className="inline-flex items-center gap-2 tabular-nums">
              <Clock className="h-4 w-4 text-[#B68B68]" strokeWidth={1.75} />
              <span>{BUSINESS.openingHours.weekdays}</span>
            </span>
          </div>

          <p className="text-[11.5px] text-[#C8C3B8]/85">
            Iliustracinė dirbtuvių nuotrauka
          </p>
        </div>
      </div>
    </section>
  );
}

import { BrandLogo } from '../components/BrandLogo';
import { BUSINESS } from '../data/business';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#111D2C] text-[#E4DFD5] pb-[64px] md:pb-0">
      <div className="stitch-divider w-full" aria-hidden="true" />

      <div className="mx-auto max-w-[1320px] px-5 py-14 sm:px-8 sm:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#pradzia" aria-label="UAB „Šerkšnė“ – į puslapio pradžią">
              <BrandLogo variant="light" showSubtitle />
            </a>
            <p className="max-w-[34ch] text-[14px] leading-[1.65] text-[#C8C3B8]">
              Drabužių taisymas, siuvimo gamyba, lombardo ir patalpų nuomos paslaugos Kaune
              nuo {BUSINESS.establishedYear} metų.
            </p>
            <p className="text-[12.5px] text-[#A5A096] tabular-nums">
              {BUSINESS.legalName} · Įm. kodas {BUSINESS.registrationNumber}
            </p>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D6B496]">
              Paslaugos
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#siuvykla" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Drabužių taisymas ir siuvimas
                </a>
              </li>
              <li>
                <a href="#gamyba" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Siuvimo gamyba
                </a>
              </li>
              <li>
                <a href="#lombardas" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Lombardo paslaugos
                </a>
              </li>
              <li>
                <a href="#nuoma" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Apgyvendinimas ir nuoma
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D6B496]">
              Informacija
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              <li>
                <a href="#apie" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Apie mus
                </a>
              </li>
              <li>
                <a href="#galerija" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Galerija
                </a>
              </li>
              <li>
                <a href="#duk" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  DUK
                </a>
              </li>
              <li>
                <a href="#kontaktai" className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]">
                  Kontaktai
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-2.5 text-[14px]">
            <h3 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D6B496]">
              Kontaktai
            </h3>
            <p className="mt-4 text-[#E4DFD5]">{BUSINESS.address.full}</p>
            <div className="flex flex-col gap-1 tabular-nums">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]"
                >
                  {phone.display}
                </a>
              ))}
            </div>
            <p>
              <a
                href={BUSINESS.emailHref}
                className="text-[#E4DFD5] transition-colors hover:text-[#D6B496]"
              >
                {BUSINESS.email}
              </a>
            </p>
            <p className="pt-1 text-[13px] text-[#A5A096] tabular-nums">
              {BUSINESS.openingHours.weekdays} · {BUSINESS.openingHours.weekend}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#F7F5F0]/10 pt-6 sm:flex-row sm:items-center sm:justify-between text-[12.5px] text-[#A5A096]">
          <p>
            © {year} {BUSINESS.legalName}. Visos teisės saugomos.
          </p>
          <p>Svetainėje naudojamos nuotraukos yra iliustracinės.</p>
        </div>
      </div>
    </footer>
  );
}

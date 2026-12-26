import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS, NAV_LINKS } from '../data/business';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E4DFD5]'
          : 'bg-[#FFFFFF] border-b border-[#E4DFD5]/80'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[76px]">
        {/* Logo */}
        <a
          href="#pradzia"
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B68B68]"
          aria-label="UAB „Šerkšnė“ – grįžti į pradžią"
        >
          <span className="hidden sm:inline-flex">
            <BrandLogo variant="dark" />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandLogo variant="dark" compact />
          </span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Pagrindinė navigacija"
          className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium text-[#262B30]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#18283B]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#B68B68] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS.phones[0].href}
            aria-label={`Skambinti telefonu ${BUSINESS.phones[0].display}`}
            title={BUSINESS.phones[0].display}
            className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E4DFD5] text-[#18283B] transition-colors hover:border-[#B68B68] hover:text-[#B68B68]"
          >
            <Phone className="h-[17px] w-[17px]" strokeWidth={1.75} />
          </a>

          <a
            href="#kontaktai"
            className="hidden sm:inline-flex items-center justify-center bg-[#18283B] px-5 py-2.5 text-[13px] font-semibold tracking-wide text-[#F7F5F0] whitespace-nowrap shrink-0 transition-colors hover:bg-[#22364F]"
          >
            Susisiekti
          </a>

          {/* Tablet / Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
            className="inline-flex xl:hidden h-11 w-11 items-center justify-center border border-[#E4DFD5] text-[#18283B] transition-colors hover:border-[#18283B]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[68px] lg:top-[76px] bottom-0 z-50 flex flex-col bg-[#18283B] text-[#F7F5F0] xl:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobilioji navigacija"
        >
          <nav aria-label="Mobilieji skyriai" className="flex flex-col px-6 pt-8 pb-6">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between border-b border-[#F7F5F0]/12 py-4 text-lg font-medium tracking-wide text-[#F7F5F0] transition-colors hover:text-[#B68B68]"
              >
                <span>{link.label}</span>
                <span className="text-xs font-normal tracking-widest text-[#B68B68] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-auto border-t border-[#F7F5F0]/12 px-6 py-7 space-y-4">
            <p className="text-xs tracking-wide text-[#C8C3B8]">
              {BUSINESS.address.full} · {BUSINESS.openingHours.weekdays}
            </p>
            <div className="flex flex-col gap-3">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#F7F5F0]/25 px-4 py-2.5 text-sm font-medium text-[#F7F5F0] tabular-nums transition-colors hover:border-[#B68B68]"
                >
                  <Phone className="h-4 w-4 text-[#B68B68]" strokeWidth={1.75} />
                  <span>{phone.display}</span>
                </a>
              ))}
              <a
                href="#kontaktai"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center bg-[#B68B68] px-4 py-2.5 text-sm font-semibold text-[#18283B] transition-colors hover:bg-[#c59b78]"
              >
                Susisiekti
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

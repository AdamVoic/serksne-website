import { useState, type FormEvent } from 'react';
import { Check, Clock, Copy, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { buildMailtoHref, BUSINESS } from '../data/business';
import { INQUIRY_SERVICE_OPTIONS } from '../data/services';

interface ContactFormState {
  name: string;
  contact: string;
  category: string;
  message: string;
}

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  contact: '',
  category: INQUIRY_SERVICE_OPTIONS[0],
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<{ subject: string; body: string; mailto: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setError('Prašome užpildyti vardą, telefono numerį arba el. paštą bei žinutės lauką.');
      return;
    }

    const subject = `Užklausa: ${form.category} (${form.name.trim()})`;
    const body = [
      'Sveiki,',
      '',
      `Vardas: ${form.name.trim()}`,
      `Kontaktas (tel. arba el. paštas): ${form.contact.trim()}`,
      `Paslaugos kategorija: ${form.category}`,
      '',
      'Žinutė:',
      form.message.trim(),
    ].join('\n');

    setDraft({
      subject,
      body,
      mailto: buildMailtoHref(subject, body),
    });
  };

  const handleCopy = async () => {
    if (!draft) return;
    try {
      await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="kontaktai"
      aria-labelledby="contact-heading"
      className="bg-[#18283B] py-20 sm:py-24 lg:py-28 text-[#F7F5F0]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Verified Contacts & Map Preview */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#D6B496]">
                Kontaktinė informacija
              </p>
              <h2
                id="contact-heading"
                className="mt-3 text-[clamp(1.85rem,3vw,2.6rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#F7F5F0]"
              >
                Susisiekite su UAB „Šerkšnė“
              </h2>
              <p className="mt-4 text-[15px] leading-[1.65] text-[#C8C3B8]">
                Mielai atsakysime į klausimus dėl drabužių taisymo, siuvimo gamybos,
                lombardo ar patalpų nuomos.
              </p>
            </div>

            <div className="space-y-5 border-t border-[#F7F5F0]/14 pt-7 text-[15px]">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#B68B68]" strokeWidth={1.75} />
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#C8C3B8]">
                    Adresas
                  </p>
                  <p className="mt-1 font-semibold text-[#F7F5F0]">{BUSINESS.legalName}</p>
                  <p className="text-[#E4DFD5]">{BUSINESS.address.street}</p>
                  <p className="text-[#E4DFD5]">
                    {BUSINESS.address.city}, {BUSINESS.address.postalCode}
                  </p>
                  <a
                    href={BUSINESS.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#D6B496] underline underline-offset-4 transition-colors hover:text-[#F7F5F0]"
                  >
                    <span>Atidaryti Google Maps maršrutą</span>
                    <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-[#B68B68]" strokeWidth={1.75} />
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#C8C3B8]">
                    Telefonai
                  </p>
                  <div className="mt-1 flex flex-col gap-1">
                    {BUSINESS.phones.map((phone) => (
                      <a
                        key={phone.href}
                        href={phone.href}
                        className="text-[16px] font-semibold text-[#F7F5F0] tabular-nums transition-colors hover:text-[#D6B496]"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-[#B68B68]" strokeWidth={1.75} />
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#C8C3B8]">
                    El. paštas
                  </p>
                  <a
                    href={BUSINESS.emailHref}
                    className="mt-1 inline-block text-[16px] font-semibold text-[#F7F5F0] transition-colors hover:text-[#D6B496]"
                  >
                    {BUSINESS.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#B68B68]" strokeWidth={1.75} />
                <div>
                  <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#C8C3B8]">
                    Darbo laikas
                  </p>
                  <p className="mt-1 text-[#F7F5F0] tabular-nums">
                    {BUSINESS.openingHours.weekdays}
                  </p>
                  <p className="text-[#C8C3B8]">{BUSINESS.openingHours.weekend}</p>
                </div>
              </div>
            </div>

            {/* Lightweight Keyless Map Preview */}
            <div className="border border-[#F7F5F0]/15 bg-[#111D2C] overflow-hidden">
              <div className="aspect-[16/9] w-full bg-[#22364F]">
                <iframe
                  title="Žemėlapis: UAB „Šerkšnė“, Šv. Gertrūdos g. 39, Kaunas"
                  src={BUSINESS.maps.embedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full w-full border-0 grayscale-[35%] contrast-[1.05]"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[12px] text-[#C8C3B8]">
                <span>{BUSINESS.address.full}</span>
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#D6B496] hover:text-[#F7F5F0]"
                >
                  Maršrutas
                </a>
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form (mailto draft) */}
          <div className="lg:col-span-7 bg-[#F7F5F0] text-[#262B30] p-6 sm:p-10 lg:p-12 border border-[#E4DFD5]">
            <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#18283B]">
              Parašykite užklausą
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5A626A]">
              Užpildžius formą bus suformuotas el. laiško juodraštis adresu{' '}
              <strong className="font-semibold text-[#18283B]">{BUSINESS.email}</strong>.
              Kad žinutė pasiektų įmonę, ją reikės išsiųsti per jūsų el. pašto programą.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="contact-name" className="text-[13px] font-semibold text-[#18283B]">
                    Vardas *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jūsų vardas"
                    className="min-h-[46px] border border-[#D5CFC2] bg-[#FFFFFF] px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-info"
                    className="text-[13px] font-semibold text-[#18283B]"
                  >
                    Telefonas arba el. paštas *
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) => setForm({ ...form, contact: e.target.value })}
                    placeholder="+370 6XX XXXXX arba el. paštas"
                    className="min-h-[46px] border border-[#D5CFC2] bg-[#FFFFFF] px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-category"
                  className="text-[13px] font-semibold text-[#18283B]"
                >
                  Paslaugos kategorija
                </label>
                <select
                  id="contact-category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="min-h-[46px] border border-[#D5CFC2] bg-[#FFFFFF] px-3.5 text-[14px] text-[#262B30] focus:border-[#18283B] focus:outline-none"
                >
                  {INQUIRY_SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-[13px] font-semibold text-[#18283B]"
                >
                  Žinutė *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Trumpai aprašykite, kokios paslaugos ar informacijos ieškote..."
                  className="border border-[#D5CFC2] bg-[#FFFFFF] p-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-900"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#18283B] px-7 py-3 text-[14px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
                >
                  <Mail className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                  <span>Paruošti el. laišką</span>
                </button>
                <span className="text-[12.5px] text-[#5A626A]">
                  Duomenys svetainėje nesaugomi.
                </span>
              </div>
            </form>

            {draft && (
              <div
                role="status"
                className="mt-7 border border-[#B68B68] bg-[#FFFFFF] p-5"
              >
                <p className="text-[14px] font-semibold text-[#18283B]">
                  Laiško juodraštis parengtas – liko jį išsiųsti
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A626A]">
                  Paspauskite žemiau esančią nuorodą, kad atidarytumėte el. pašto programą su
                  užpildytu laišku adresu <strong className="font-semibold text-[#18283B]">{BUSINESS.email}</strong>,
                  arba nukopijuokite tekstą.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={draft.mailto}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#18283B] px-5 py-2.5 text-[13.5px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
                  >
                    <ExternalLink className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                    <span>Atidaryti el. pašto programoje</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#18283B]/30 px-5 py-2.5 text-[13.5px] font-medium text-[#18283B] transition-colors hover:border-[#18283B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#9B714F]" strokeWidth={2} />
                        <span>Nukopijuota</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.75} />
                        <span>Kopijuoti tekstą</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

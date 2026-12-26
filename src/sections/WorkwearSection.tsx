import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  HardHat,
  Layers,
  Mail,
  Shirt,
  Shield,
  Umbrella,
} from 'lucide-react';
import { buildMailtoHref, BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { WORKWEAR_HIGHLIGHTS, WORKWEAR_PRODUCT_OPTIONS } from '../data/services';
import { SafeImage } from '../components/SafeImage';

const HIGHLIGHT_ICONS = [Shirt, HardHat, Shield, Umbrella, Layers];

interface WorkwearFormState {
  company: string;
  contactName: string;
  phone: string;
  email: string;
  productType: string;
  quantity: string;
  deadline: string;
  notes: string;
}

const INITIAL_FORM: WorkwearFormState = {
  company: '',
  contactName: '',
  phone: '',
  email: '',
  productType: WORKWEAR_PRODUCT_OPTIONS[0],
  quantity: '',
  deadline: '',
  notes: '',
};

export function WorkwearSection() {
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState<WorkwearFormState>(INITIAL_FORM);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState<{ subject: string; body: string; mailto: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.company.trim() || !form.contactName.trim() || (!form.phone.trim() && !form.email.trim())) {
      setError('Prašome nurodyti įmonės pavadinimą, kontaktinį asmenį ir telefono numerį arba el. paštą.');
      return;
    }

    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Patikrinkite el. pašto adreso formatą.');
      return;
    }

    const subject = `Gamybos užklausa – ${form.company.trim()}`;
    const body = [
      'Sveiki,',
      '',
      'Norime pasiteirauti dėl siuvimo gamybos pagal užsakymą.',
      '',
      `Įmonės pavadinimas: ${form.company.trim()}`,
      `Kontaktinis asmuo: ${form.contactName.trim()}`,
      `Telefonas: ${form.phone.trim() || 'Nenurodytas'}`,
      `El. paštas: ${form.email.trim() || 'Nenurodytas'}`,
      `Gaminių tipas: ${form.productType}`,
      `Preliminarus kiekis: ${form.quantity.trim() || 'Nenurodytas'}`,
      `Pageidaujamas terminas: ${form.deadline.trim() || 'Nenurodytas'}`,
      '',
      'Papildoma informacija:',
      form.notes.trim() || '—',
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
      id="gamyba"
      aria-labelledby="workwear-heading"
      className="bg-[#EFECE5] py-20 sm:py-24 lg:py-28 border-t border-[#E4DFD5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Header Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end pb-12 border-b border-[#D5CFC2]">
          <div className="lg:col-span-7">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Verslui ir organizacijoms
            </p>
            <h2
              id="workwear-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Siuvimo gamyba pagal užsakymą
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] leading-[1.65] text-[#5A626A]">
              Siuvame darbo drabužius, galvos apdangalus, gerai matomas liemenes, lietaus
              apsiaustus ir vykdome individualius tekstilės gamybos užsakymus pagal įmonės
              poreikius.
            </p>
          </div>
        </div>

        {/* Visual Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7">
            <SafeImage
              src={MEDIA.workwearProduction.src}
              alt={MEDIA.workwearProduction.alt}
              className="aspect-[16/10] lg:h-full w-full"
              showIllustrativeLabel
            />
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <SafeImage
              src={MEDIA.heroWorkshop.src}
              alt="Siuvimo dirbtuvių darbo stalas su audiniais ir pramonine įranga"
              className="aspect-[16/10] w-full"
              objectPosition="right 55%"
              showIllustrativeLabel
              illustrativeText="Detalė · Iliustracinė nuotrauka"
            />
            <div className="flex flex-col justify-between bg-[#18283B] p-7 text-[#F7F5F0]">
              <div>
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#D6B496]">
                  Individualus derinimas
                </p>
                <p className="mt-3 font-serif text-[25px] leading-[1.28] text-[#F7F5F0]">
                  Užsakymo apimtis, audiniai ir terminai aptariami tiesiogiai pagal jūsų
                  įmonės veiklos pobūdį.
                </p>
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setFormOpen((prev) => !prev)}
                  aria-expanded={formOpen}
                  aria-controls="workwear-inquiry-panel"
                  className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 bg-[#B68B68] px-6 py-2.5 text-[13.5px] font-semibold text-[#111D2C] transition-colors hover:bg-[#c89e7c]"
                >
                  <span>{formOpen ? 'Slėpti užklausos formą' : 'Pateikti gamybos užklausą'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Workwear Categories */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 border-t border-[#D5CFC2] pt-10">
          {WORKWEAR_HIGHLIGHTS.map((item, index) => {
            const Icon = HIGHLIGHT_ICONS[index] ?? Shirt;
            return (
              <div key={item.id} className="flex flex-col">
                <Icon className="h-5 w-5 text-[#9B714F]" strokeWidth={1.65} />
                <h3 className="mt-4 text-[16px] font-semibold text-[#18283B] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#5A626A]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Expandable B2B Inquiry Form */}
        {formOpen && (
          <div
            id="workwear-inquiry-panel"
            className="mt-12 bg-[#FFFFFF] border border-[#D5CFC2] p-6 sm:p-10"
          >
            <div className="max-w-2xl">
              <h3 className="text-[22px] sm:text-[26px] font-semibold tracking-tight text-[#18283B]">
                Gamybos užklausos paruošimas
              </h3>
              <p className="mt-2 text-[14px] leading-[1.65] text-[#5A626A]">
                Užpildžius formą bus parengtas el. laiško juodraštis adresu{' '}
                <strong className="font-semibold text-[#18283B]">{BUSINESS.email}</strong>.
                Ši svetainė duomenų nesiunčia automatiškai – laišką reikės išsiųsti per jūsų
                el. pašto programą.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="b2b-company" className="text-[13px] font-semibold text-[#18283B]">
                  Įmonės pavadinimas *
                </label>
                <input
                  id="b2b-company"
                  type="text"
                  required
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  placeholder="Pvz., UAB „Pavyzdys“"
                  className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="b2b-contact" className="text-[13px] font-semibold text-[#18283B]">
                  Kontaktinis asmuo *
                </label>
                <input
                  id="b2b-contact"
                  type="text"
                  required
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="Vardas ir pavardė"
                  className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="b2b-phone" className="text-[13px] font-semibold text-[#18283B]">
                  Telefonas
                </label>
                <input
                  id="b2b-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+370 6XX XXXXX"
                  className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="b2b-email" className="text-[13px] font-semibold text-[#18283B]">
                  El. paštas
                </label>
                <input
                  id="b2b-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="vardas@imone.lt"
                  className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="b2b-product" className="text-[13px] font-semibold text-[#18283B]">
                  Gaminių tipas
                </label>
                <select
                  id="b2b-product"
                  value={form.productType}
                  onChange={(e) => setForm({ ...form, productType: e.target.value })}
                  className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                >
                  {WORKWEAR_PRODUCT_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="b2b-quantity" className="text-[13px] font-semibold text-[#18283B]">
                    Preliminarus kiekis
                  </label>
                  <input
                    id="b2b-quantity"
                    type="text"
                    value={form.quantity}
                    onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                    placeholder="Pvz., 25 vnt."
                    className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="b2b-deadline" className="text-[13px] font-semibold text-[#18283B]">
                    Pageidaujamas terminas
                  </label>
                  <input
                    id="b2b-deadline"
                    type="text"
                    value={form.deadline}
                    onChange={(e) => setForm({ ...form, deadline: e.target.value })}
                    placeholder="Pvz., iki rudens"
                    className="min-h-[44px] border border-[#D5CFC2] bg-[#F7F5F0]/50 px-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2 flex flex-col gap-1.5">
                <label htmlFor="b2b-notes" className="text-[13px] font-semibold text-[#18283B]">
                  Papildoma informacija
                </label>
                <textarea
                  id="b2b-notes"
                  rows={4}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Aprašykite audinio pageidavimus, spalvas, dydžius ar kitus reikalavimus..."
                  className="border border-[#D5CFC2] bg-[#F7F5F0]/50 p-3.5 text-[14px] text-[#262B30] placeholder:text-[#838A91] focus:border-[#18283B] focus:bg-[#FFFFFF] focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="sm:col-span-2 border border-red-300 bg-red-50 px-4 py-3 text-[13.5px] font-medium text-red-900"
                >
                  {error}
                </p>
              )}

              <div className="sm:col-span-2 flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#18283B] px-7 py-2.5 text-[14px] font-semibold text-[#F7F5F0] transition-colors hover:bg-[#22364F]"
                >
                  <Mail className="h-4 w-4 text-[#B68B68]" strokeWidth={1.85} />
                  <span>Paruošti el. laiško juodraštį</span>
                </button>
                <p className="text-[12.5px] text-[#5A626A]">
                  Asmens duomenys svetainėje nesaugomi.
                </p>
              </div>
            </form>

            {draft && (
              <div
                role="status"
                className="mt-8 border border-[#B68B68] bg-[#F7F5F0] p-5 sm:p-6"
              >
                <p className="text-[14px] font-semibold text-[#18283B]">
                  El. laiško juodraštis paruoštas (dar neišsiųstas)
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#5A626A]">
                  Norėdami išsiųsti užklausą UAB „Šerkšnė“, paspauskite mygtuką žemiau – atsidarys
                  jūsų el. pašto programa su užpildytu tekstu. Jei programa neatsidaro, galite
                  nukopijuoti tekstą ir išsiųsti jį adresu{' '}
                  <strong className="font-semibold text-[#18283B]">{BUSINESS.email}</strong>.
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-3">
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
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#18283B]/30 bg-[#FFFFFF] px-5 py-2.5 text-[13.5px] font-medium text-[#18283B] transition-colors hover:border-[#18283B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-[#9B714F]" strokeWidth={2} />
                        <span>Nukopijuota</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={1.75} />
                        <span>Kopijuoti laiško tekstą</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

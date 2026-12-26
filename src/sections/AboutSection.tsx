import { Clock, Layers, MapPin, MessageSquare } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/media';
import { HOW_IT_WORKS_STEPS, WHY_CHOOSE_ITEMS } from '../data/services';
import { SafeImage } from '../components/SafeImage';

const WHY_ICONS = [Clock, Layers, MessageSquare, MapPin];

export function AboutSection() {
  return (
    <section
      id="apie"
      aria-labelledby="about-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* About Editorial Split */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Apie įmonę
            </p>
            <h2
              id="about-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Apie UAB Šerkšnė
            </h2>
            <p className="mt-6 font-serif text-[23px] sm:text-[26px] leading-[1.42] text-[#18283B]">
              UAB „Šerkšnė“ – Kaune veikianti įmonė, kurios veikla siekia 1992 metus.
            </p>
            <p className="mt-5 text-[15.5px] leading-[1.7] text-[#5A626A] max-w-[58ch]">
              Įmonė teikia siuvimo ir drabužių taisymo paslaugas, vykdo tekstilės gamybos
              užsakymus, taip pat teikia lombardo ir nuomos paslaugas. Mūsų veiklos pagrindas –
              nuoseklus darbas, aiškus bendravimas ir pagarba kiekvienam kliento poreikiui.
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#E4DFD5] pt-7 max-w-lg">
              <div>
                <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#5A626A]">
                  Veiklos pradžia
                </dt>
                <dd className="mt-1.5 text-[26px] font-semibold text-[#18283B] tabular-nums">
                  {BUSINESS.establishedYear} m.
                </dd>
              </div>
              <div>
                <dt className="text-[12px] font-medium uppercase tracking-[0.12em] text-[#5A626A]">
                  Įmonės kodas
                </dt>
                <dd className="mt-1.5 text-[22px] sm:text-[26px] font-semibold text-[#18283B] tabular-nums">
                  {BUSINESS.registrationNumber}
                </dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <SafeImage
              src={MEDIA.leatherFurCraft.src}
              alt="Siuvimo amato detalės: kruopštus rankinis darbas su oda, kailiu ir siuvimo įrankiais"
              className="aspect-[4/3] w-full"
              showIllustrativeLabel
            />
          </div>
        </div>

        {/* Why Choose Šerkšnė */}
        <div className="mt-20 sm:mt-24 border-t border-[#E4DFD5] pt-16">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Patikimumo pagrindas
            </p>
            <h3 className="mt-2.5 text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#18283B]">
              Kodėl verta rinktis Šerkšnę?
            </h3>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx] ?? Clock;
              return (
                <div
                  key={item.number}
                  className="flex flex-col border-t border-[#18283B]/18 pt-6"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-[#9B714F]" strokeWidth={1.65} />
                    <span className="text-[12px] font-medium tracking-widest text-[#5A626A] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h4 className="mt-5 text-[18px] font-semibold leading-snug text-[#18283B]">
                    {item.title}
                  </h4>
                  <p className="mt-2.5 text-[14px] leading-[1.65] text-[#5A626A]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div className="mt-20 sm:mt-24 bg-[#EFECE5] border border-[#E4DFD5] px-6 py-12 sm:px-10 sm:py-14 lg:px-12">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-10 border-b border-[#D5CFC2]">
            <div>
              <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
                Aiški eiga
              </p>
              <h3 className="mt-2 text-[26px] sm:text-[32px] font-semibold tracking-[-0.02em] text-[#18283B]">
                Kaip užsisakyti paslaugą?
              </h3>
            </div>
            <p className="text-[13.5px] text-[#5A626A] max-w-[40ch]">
              Keturi paprasti žingsniai nuo pirmo klausimo iki suderinto rezultato.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((s) => (
              <li key={s.step} className="flex flex-col">
                <span className="font-serif text-[34px] leading-none font-medium text-[#9B714F] tabular-nums">
                  {s.step}
                </span>
                <h4 className="mt-4 text-[18px] font-semibold text-[#18283B]">{s.title}</h4>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#5A626A]">{s.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

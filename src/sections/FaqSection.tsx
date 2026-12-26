import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/services';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <section
      id="duk"
      aria-labelledby="faq-heading"
      className="bg-[#FFFFFF] py-20 sm:py-24 lg:py-28 border-t border-[#E4DFD5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Naudinga informacija
            </p>
            <h2
              id="faq-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.45rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Dažniausiai užduodami klausimai
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#5A626A]">
              Jei neradote atsakymo į savo klausimą, susisiekite su mumis telefonu arba el.
              paštu darbo dienomis nuo 08:00 iki 17:00 val.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-[#18283B]/20">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;
              return (
                <div key={item.id} className="border-b border-[#E4DFD5]">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full min-h-[64px] items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#9B714F]"
                    >
                      <span className="text-[17px] sm:text-[18px] font-semibold leading-snug text-[#18283B]">
                        {item.question}
                      </span>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#E4DFD5] text-[#18283B]">
                        {isOpen ? (
                          <Minus className="h-4 w-4 text-[#9B714F]" strokeWidth={1.85} />
                        ) : (
                          <Plus className="h-4 w-4" strokeWidth={1.85} />
                        )}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-6 sm:pr-12"
                    >
                      <p className="text-[15px] leading-[1.7] text-[#5A626A] max-w-[66ch]">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

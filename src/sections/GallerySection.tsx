import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/services';
import { Lightbox } from '../components/Lightbox';

const CATEGORIES: Array<'Visi' | GalleryItem['category']> = [
  'Visi',
  'Siuvykla',
  'Gamyba',
  'Oda ir kailis',
  'Patalpos',
];

export function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState<'Visi' | GalleryItem['category']>('Visi');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'Visi') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="galerija"
      aria-labelledby="gallery-heading"
      className="bg-[#F7F5F0] py-20 sm:py-24 lg:py-28 border-t border-[#E4DFD5]"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between pb-10 border-b border-[#E4DFD5]">
          <div className="max-w-xl">
            <p className="text-[12px] font-semibold tracking-[0.18em] uppercase text-[#9B714F]">
              Vizualinė apžvalga
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 text-[clamp(1.85rem,3vw,2.65rem)] font-semibold tracking-[-0.02em] leading-[1.15] text-[#18283B]"
            >
              Mūsų darbų ir paslaugų galerija
            </h2>
            <p className="mt-3 text-[13.5px] text-[#5A626A]">
              Žemiau pateiktos nuotraukos yra iliustracinės. Norėdami peržiūrėti išsamiau,
              paspauskite ant bet kurios nuotraukos.
            </p>
          </div>

          {/* Interactive category filter buttons */}
          <div
            role="group"
            aria-label="Filtruoti galeriją pagal kategoriją"
            className="flex flex-wrap gap-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`min-h-[40px] px-4 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#18283B] text-[#F7F5F0]'
                      : 'border border-[#D5CFC2] bg-[#FFFFFF] text-[#262B30] hover:border-[#18283B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group flex flex-col text-left bg-[#FFFFFF] border border-[#E4DFD5] transition-colors hover:border-[#B68B68] focus-visible:outline-offset-[-2px]"
              aria-label={`Atidaryti nuotrauką: ${item.title}`}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#E4DFD5]">
                <img
                  src={item.image.src}
                  alt={item.image.alt}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: item.objectPosition ?? 'center center' }}
                  className={`h-full w-full object-cover transition-transform duration-500 ease-out ${
                    item.detailZoom
                      ? 'scale-[1.35] group-hover:scale-[1.42]'
                      : 'group-hover:scale-[1.04]'
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-[#18283B]/75 text-[#F7F5F0] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
              <div className="p-4">
                <p className="text-[11.5px] font-medium text-[#9B714F]">{item.category}</p>
                <h3 className="mt-1 text-[15px] font-semibold text-[#18283B] leading-snug">
                  {item.title}
                </h3>
                <p className="mt-1 text-[12px] text-[#5A626A]">Iliustracinė nuotrauka</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          items={visibleItems}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onChange={setLightboxIndex}
        />
      )}
    </section>
  );
}

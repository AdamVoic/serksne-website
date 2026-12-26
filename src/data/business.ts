/**
 * Centralizuotas UAB „Šerkšnė“ verslo duomenų failas.
 * Norėdami atnaujinti kontaktus, darbo laiką ar nuorodas, redaguokite tik šį failą.
 */

export const BUSINESS = {
  legalName: 'UAB „Šerkšnė“',
  brandName: 'Šerkšnė',
  brandWordmark: 'ŠERKŠNĖ',
  brandSubtitle: 'UAB · KAUNAS',
  registrationNumber: '233546980',
  establishedYear: 1992,
  city: 'Kaunas',
  country: 'Lietuva',
  address: {
    street: 'Šv. Gertrūdos g. 39',
    city: 'Kaunas',
    postalCode: '44283',
    full: 'Šv. Gertrūdos g. 39, Kaunas, 44283',
    short: 'Šv. Gertrūdos g. 39, Kaunas',
  },
  phones: [
    {
      display: '+370 656 35736',
      href: 'tel:+37065635736',
      label: 'Mob. tel.',
    },
    {
      display: '+370 37 209 242',
      href: 'tel:+37037209242',
      label: 'Tel.',
    },
  ],
  email: 'info@serksne.lt',
  emailHref: 'mailto:info@serksne.lt',
  websiteUrl: 'https://www.serksne.lt/',
  openingHours: {
    weekdays: 'I–V 08:00–17:00',
    weekend: 'VI–VII Nedirbame',
    fullText: 'Pirmadienis–penktadienis 08:00–17:00; šeštadienis–sekmadienis nedirbame',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=%C5%A0v.+Gertr%C5%ABdos+g.+39,+Kaunas+44283,+Lithuania',
    searchUrl:
      'https://www.google.com/maps/search/?api=1&query=%C5%A0v.+Gertr%C5%ABdos+g.+39,+Kaunas+44283,+Lithuania',
    embedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=23.8965%2C54.8942%2C23.9085%2C54.9012&layer=mapnik&marker=54.8977%2C23.9025',
  },
} as const;

export const NAV_LINKS = [
  { label: 'Pradžia', href: '#pradzia' },
  { label: 'Siuvykla', href: '#siuvykla' },
  { label: 'Siuvimo gamyba', href: '#gamyba' },
  { label: 'Lombardas', href: '#lombardas' },
  { label: 'Nuoma', href: '#nuoma' },
  { label: 'Apie mus', href: '#apie' },
  { label: 'Kontaktai', href: '#kontaktai' },
] as const;

/**
 * Sukuria saugią mailto: nuorodą su koduota tema ir žinutės tekstu.
 */
export function buildMailtoHref(subject: string, body: string): string {
  const encodedSubject = encodeURIComponent(subject);
  const encodedBody = encodeURIComponent(body);
  return `mailto:${BUSINESS.email}?subject=${encodedSubject}&body=${encodedBody}`;
}

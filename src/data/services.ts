import { MEDIA, type MediaAsset } from './media';

export interface MainService {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  description: string;
  details: string[];
  note: string;
  ctaLabel: string;
  sectionHref: string;
  image: MediaAsset;
}

export interface TailoringItem {
  id: string;
  title: string;
  description: string;
  examples: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Siuvykla' | 'Gamyba' | 'Oda ir kailis' | 'Patalpos';
  caption: string;
  image: MediaAsset;
  /** CSS object-position value for zoomed editorial framing */
  objectPosition?: string;
  /** Optional subtle scale for detail study framing */
  detailZoom?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const MAIN_SERVICES: MainService[] = [
  {
    id: 'siuvykla',
    number: '01',
    categoryLabel: 'Siuvykla',
    title: 'Drabužių taisymas ir siuvimas',
    description:
      'Drabužių taisymas, trumpinimas, siaurinimas, užtrauktukų ir pamušalų keitimas.',
    details: [
      'Kelnių, sijonų, švarkų ir paltų pritaikymas pagal figūrą.',
      'Užtrauktukų, sagų, kniedžių ir pamušalų keitimas.',
      'Odinių drabužių bei kailinių gaminių taisymas ir siuvimas.',
    ],
    note: 'Kaina ir terminas priklauso nuo audinio tipo, drabužio būklės ir darbų sudėtingumo.',
    ctaLabel: 'Siuvyklos paslaugos',
    sectionHref: '#siuvykla',
    image: MEDIA.tailoringCraft,
  },
  {
    id: 'gamyba',
    number: '02',
    categoryLabel: 'Siuvimo gamyba',
    title: 'Darbo drabužių ir tekstilės gamyba',
    description:
      'Darbo drabužių, galvos apdangalų, gerai matomų liemenių ir apsiaustų siuvimas pagal užsakymą.',
    details: [
      'Darbo drabužių siuvimas įmonėms ir komandoms.',
      'Galvos apdangalai, gerai matomos liemenės ir lietaus apsiaustai.',
      'Individualūs tekstilės gamybos užsakymai pagal pateiktus poreikius.',
    ],
    note: 'Gamybos apimtis, medžiagos ir terminai aptariami individualiai.',
    ctaLabel: 'Pateikti užklausą',
    sectionHref: '#gamyba',
    image: MEDIA.workwearProduction,
  },
  {
    id: 'lombardas',
    number: '03',
    categoryLabel: 'Lombardas',
    title: 'Lombardo paslaugos',
    description:
      'Informacija apie lombardo paslaugas ir individualias sąlygas suteikiama susisiekus su darbuotojais.',
    details: [
      'Dėl aktualių lombardo sąlygų ir tvarkos konsultuojame telefonu arba el. paštu.',
      'Kiekviena užklausa aptariama individualiai ir konfidencialiai.',
      'Priėmimo ir konsultavimo laikas derinamas įmonės darbo valandomis.',
    ],
    note: 'Svetainėje neskelbiamos fiksuotos finansinės sąlygos – aktualią informaciją suteiks darbuotojai.',
    ctaLabel: 'Teirautis dėl paslaugos',
    sectionHref: '#lombardas',
    image: MEDIA.pawnshopCounter,
  },
  {
    id: 'nuoma',
    number: '04',
    categoryLabel: 'Nuoma',
    title: 'Apgyvendinimas ir patalpų nuoma',
    description:
      'Dėl apgyvendinimo, patalpų prieinamumo ir nuomos sąlygų susisiekite su įmone.',
    details: [
      'Informacija apie šiuo metu laisvas patalpas ar apgyvendinimo galimybes.',
      'Nuomos sąlygos ir laikotarpis aptariami tiesiogiai su įmonės atstovais.',
      'Galimybė susiderinti apžiūros ir konsultacijos laiką.',
    ],
    note: 'Nuotraukos svetainėje yra iliustracinės. Konkreti informacija suteikiama susisiekus.',
    ctaLabel: 'Teirautis dėl nuomos',
    sectionHref: '#nuoma',
    image: MEDIA.rentalInterior,
  },
];

export const TAILORING_SERVICES: TailoringItem[] = [
  {
    id: 'kelniu-trumpinimas',
    title: 'Kelnių trumpinimas',
    description:
      'Tikslus kasdienių, klasikinių ar džinsinių kelnių ilgio pritaikymas išlaikant originalią apačios liniją.',
    examples: ['Klasikinių kelnių palenkimas', 'Džinsų trumpinimas', 'Juostelės ir siūlių sutvarkymas'],
  },
  {
    id: 'drabuziu-siaurinimas',
    title: 'Drabužių siaurinimas',
    description:
      'Drabužių pritaikymas pagal figūrą per liemenį, šonus, pečių liniją ar rankoves.',
    examples: ['Kelnių ir sijonų įėmimas', 'Marškinių ar suknelių siaurinimas', 'Silueto koregavimas'],
  },
  {
    id: 'sijonu-taisymas',
    title: 'Sijonų taisymas',
    description:
      'Kruopštus sijonų ilgio, liemens ir susidėvėjusių siūlių tvarkymas.',
    examples: ['Sijono trumpinimas', 'Liemens pritaikymas', 'Skeltukų ir siūlių sutvirtinimas'],
  },
  {
    id: 'svarku-taisymas',
    title: 'Švarkų taisymas',
    description:
      'Klasikinių ir laisvalaikio švarkų rankovių ilgio, pečių ir vidinių siūlių koregavimas.',
    examples: ['Rankovių trumpinimas', 'Švarko siaurinimas per šonus', 'Sagų ir kilpų tvarkymas'],
  },
  {
    id: 'paltu-striukiu-taisymas',
    title: 'Paltų ir striukių taisymas',
    description:
      'Viršutinių sezoninių drabužių atnaujinimas, ilgio reguliavimas ir plyšimų tvarkymas.',
    examples: ['Rankovių ir ilgio koregavimas', 'Kišenių įplyšimų siuvimas', 'Susegimo detalių keitimas'],
  },
  {
    id: 'uztrauktuku-keitimas',
    title: 'Užtrauktukų keitimas',
    description:
      'Sugedusių ar nusidėvėjusių užtrauktukų keitimas striukėse, kelnėse, sijonuose ir kituose gaminiuose.',
    examples: ['Striukių ir paltų užtrauktukai', 'Kelnių ir džinsų užtrauktukai', 'Slaptieji sijonų užtrauktukai'],
  },
  {
    id: 'pamusaluku-keitimas',
    title: 'Pamušalų keitimas',
    description:
      'Visiškas arba dalinis išplyšusių ir susidėvėjusių pamušalų keitimas viršutiniuose drabužiuose.',
    examples: ['Švarkų pamušalo keitimas', 'Paltų ir striukių pamušalas', 'Rankovių pamušalo atnaujinimas'],
  },
  {
    id: 'odiniu-drabuziu-taisymas',
    title: 'Odinių drabužių taisymas',
    description:
      'Specializuotas odinių striukių, sijonų, kelnių ir kitų gaminių taisymas pritaikytomis siūlėmis.',
    examples: ['Siūlių atnaujinimas odoje', 'Užtrauktukų keitimas odinėse striukėse', 'Ilgio ir rankovių koregavimas'],
  },
  {
    id: 'kailiniu-gaminiu-taisymas',
    title: 'Kailinių gaminių taisymas ir siuvimas',
    description:
      'Kailinių gaminių priežiūra, smulkus ir didesnis remontas bei individualūs siuvimo darbai.',
    examples: ['Kailinių siūlių ir kraštų tvarkymas', 'Pamušalo ir užsegimų keitimas', 'Modelio koregavimas ir siuvimas'],
  },
];

export const WORKWEAR_HIGHLIGHTS = [
  {
    id: 'darbo-drabuziai',
    title: 'Darbo drabužiai',
    description:
      'Kasdieniam darbui skirti švarkai, kelnės, kombinezonai ir komplektai, pritaikyti intensyviam dėvėjimui.',
  },
  {
    id: 'galvos-apdangalai',
    title: 'Galvos apdangalai',
    description:
      'Funkcionalios kepurės ir kiti tekstiliniai galvos apdangalai įvairių sričių darbuotojams.',
  },
  {
    id: 'liemenes',
    title: 'Gerai matomos liemenės',
    description:
      'Matomumą gerinančios liemenės su šviesą atspindinčiomis juostomis lauko ir gamybos darbams.',
  },
  {
    id: 'lietaus-apsiaustai',
    title: 'Lietaus apsiaustai',
    description:
      'Nuo drėgmės ir vėjo saugantys apsiaustai, patogūs dėvėti ant darbo ar viršutinių drabužių.',
  },
  {
    id: 'individualus-uzsakymai',
    title: 'Individualūs gamybos užsakymai',
    description:
      'Galimybė aptarti specifinius fasonus, dydžių eiles, audinius ir siuvimo apimtis pagal įmonės poreikį.',
  },
] as const;

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Ilgametė veiklos patirtis',
    description:
      'UAB „Šerkšnė“ veikla Kaune siekia 1992 metus. Nuoseklus darbas ir patirtis leidžia tiksliai įvertinti kiekvieną užsakymą.',
  },
  {
    number: '02',
    title: 'Paslaugų įvairovė',
    description:
      'Vienoje vietoje derinamas kasdienis drabužių taisymas, odos ir kailių darbai, darbo drabužių gamyba, lombardas bei nuoma.',
  },
  {
    number: '03',
    title: 'Individualus užsakymų aptarimas',
    description:
      'Prieš pradedant darbus aptariama medžiaga, darbų apimtis, reali kaina ir terminas – be neaiškių pažadų.',
  },
  {
    number: '04',
    title: 'Patogi vieta Kauno centre',
    description:
      'Siuvykla įsikūrusi Šv. Gertrūdos g. 39, lengvai pasiekiamoje Kauno centro vietoje.',
  },
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Susisiekite',
    description: 'Pasirinkite paslaugą ir susisiekite telefonu arba el. paštu.',
  },
  {
    step: '02',
    title: 'Aptarkite poreikį',
    description: 'Pateikite informaciją apie norimą darbą arba užsakymą.',
  },
  {
    step: '03',
    title: 'Suderinkite sąlygas',
    description: 'Aptarkite kainą, darbų apimtį ir terminą.',
  },
  {
    step: '04',
    title: 'Gaukite paslaugą',
    description: 'Veiksmai ir atsiėmimas suderinami su darbuotojais.',
  },
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Siuvimo dirbtuvių atmosfera',
    category: 'Siuvykla',
    caption: 'Rankinis drabužių pritaikymas ir kruopštus darbas su vilnoniais audiniais.',
    image: MEDIA.heroWorkshop,
    objectPosition: 'center center',
  },
  {
    id: 'gal-2',
    title: 'Užtrauktuko keitimas švarke',
    category: 'Siuvykla',
    caption: 'Tiksli siūlė ir kokybiškos metalinės furnitūros parinkimas drabužio taisymui.',
    image: MEDIA.tailoringCraft,
    objectPosition: 'center center',
  },
  {
    id: 'gal-3',
    title: 'Darbo drabužių gamybos linija',
    category: 'Gamyba',
    caption: 'Paruošti darbo švarkai, galvos apdangalai ir gerai matomos liemenės gamybos ceche.',
    image: MEDIA.workwearProduction,
    objectPosition: 'center center',
  },
  {
    id: 'gal-4',
    title: 'Odos ir kailio detalės',
    category: 'Oda ir kailis',
    caption: 'Rankinis odinės apykaklės ir natūralaus kailio siūlės taisymas.',
    image: MEDIA.leatherFurCraft,
    objectPosition: 'center center',
  },
  {
    id: 'gal-5',
    title: 'Klientų aptarnavimo erdvė',
    category: 'Patalpos',
    caption: 'Tvarkinga, konfidenciali ir profesionali konsultacijų aplinka.',
    image: MEDIA.pawnshopCounter,
    objectPosition: 'center center',
  },
  {
    id: 'gal-6',
    title: 'Interjeras patalpų nuomai',
    category: 'Patalpos',
    caption: 'Šviesi, neutrali erdvė aukštais langais ir natūralaus medžio grindimis.',
    image: MEDIA.rentalInterior,
    objectPosition: 'center center',
  },
  {
    id: 'gal-7',
    title: 'Pramoninė siuvimo įranga',
    category: 'Gamyba',
    caption: 'Stambesnio plano kadras: pramoninė siuvimo mašina ir siūlų ritės dirbtuvėse.',
    image: MEDIA.heroWorkshop,
    objectPosition: 'right 65%',
    detailZoom: true,
  },
  {
    id: 'gal-8',
    title: 'Tekstilės ir siūlių kokybė',
    category: 'Siuvykla',
    caption: 'Audinio tekstūros, kreidos žymėjimo ir metalinių žirklių detalė ant darbo stalo.',
    image: MEDIA.tailoringCraft,
    objectPosition: 'left 35%',
    detailZoom: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Ar taisote kelnes ir striukes?',
    answer:
      'Taip, siuvykloje atliekame kelnių trumpinimą, siaurinimą, siūlių tvarkymą, taip pat striukių ir paltų taisymo darbus – nuo rankovių ilgio koregavimo iki pamušalų ar detalių atnaujinimo.',
  },
  {
    id: 'faq-2',
    question: 'Ar galima pakeisti užtrauktuką?',
    answer:
      'Taip, keičiame užtrauktukus striukėse, paltuose, kelnėse, džinsuose ir sijonuose. Priklausomai nuo gaminio tipo parenkamas tinkamas užtrauktukas arba galima pateikti savą.',
  },
  {
    id: 'faq-3',
    question: 'Ar taisote odinius drabužius?',
    answer:
      'Taip, taisome odinius drabužius bei kailinius gaminius. Dėl konkretaus pažeidimo, medžiagos ir galimo sprendimo geriausia pasitarti parodžius gaminį siuvykloje arba susisiekus telefonu.',
  },
  {
    id: 'faq-4',
    question: 'Ar siuvate darbo drabužius pagal užsakymą?',
    answer:
      'Taip, UAB „Šerkšnė“ vykdo darbo drabužių, galvos apdangalų, gerai matomų liemenių, lietaus apsiaustų ir kitus individualius tekstilės gamybos užsakymus. Norėdami aptarti apimtį ir terminus, užpildykite gamybos užklausos formą arba parašykite el. paštu.',
  },
  {
    id: 'faq-5',
    question: 'Kaip sužinoti siuvimo kainą?',
    answer:
      'Tiksli kaina nustatoma įvertinus konkretų drabužį arba užsakymo aprašymą. Ji priklauso nuo audinio ar odos tipo, gaminio būklės ir reikalingų darbų sudėtingumo.',
  },
  {
    id: 'faq-6',
    question: 'Kiek laiko trunka drabužių taisymas?',
    answer:
      'Terminas priklauso nuo darbo sudėtingumo ir tuo metu esančio siuvyklos užimtumo. Numatoma atlikimo data visuomet suderinama priimant drabužį arba konsultacijos metu.',
  },
  {
    id: 'faq-7',
    question: 'Kaip susisiekti dėl lombardo paslaugų?',
    answer:
      'Dėl lombardo paslaugų ir aktualių sąlygų prašome skambinti telefonais +370 656 35736 arba +370 37 209 242 darbo dienomis nuo 08:00 iki 17:00 val., arba rašyti el. paštu info@serksne.lt.',
  },
  {
    id: 'faq-8',
    question: 'Kaip teirautis dėl patalpų nuomos?',
    answer:
      'Apie šiuo metu siūlomas apgyvendinimo ar patalpų nuomos galimybes, prieinamumą ir sąlygas informaciją suteikiame tiesiogiai telefonu arba el. paštu info@serksne.lt.',
  },
  {
    id: 'faq-9',
    question: 'Kur yra siuvykla?',
    answer:
      'UAB „Šerkšnė“ siuvykla įsikūrusi adresu Šv. Gertrūdos g. 39, Kaunas, 44283. Dirbame pirmadieniais–penktadieniais nuo 08:00 iki 17:00 val.',
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  'Drabužių taisymas ir siuvimas',
  'Odinių drabužių ir kailinių taisymas',
  'Darbo drabužių ir tekstilės gamyba',
  'Lombardo paslaugos',
  'Apgyvendinimas ir patalpų nuoma',
  'Kita užklausa',
] as const;

export const WORKWEAR_PRODUCT_OPTIONS = [
  'Darbo drabužiai (švarkai, kelnės, kombinezonai)',
  'Gerai matomos liemenės',
  'Galvos apdangalai',
  'Lietaus apsiaustai',
  'Mišrus arba individualus užsakymas',
] as const;

/**
 * Vaizdų registras.
 * Norėdami pakeisti iliustracines nuotraukas tikromis įmonės nuotraukomis,
 * įkelkite jas į src/assets/images/ ir atnaujinkite importus žemiau.
 */

import heroWorkshop from '../assets/images/hero_tailoring_workshop_1798279954892.jpg';
import tailoringCraft from '../assets/images/service_tailoring_craft_1798279957220.jpg';
import workwearProduction from '../assets/images/service_workwear_production_1798279955765.jpg';
import pawnshopCounter from '../assets/images/service_pawnshop_counter_1798279955790.jpg';
import rentalInterior from '../assets/images/service_rental_interior_1798279956175.jpg';
import leatherFurCraft from '../assets/images/tailoring_leather_fur_1798279958496.jpg';

export interface MediaAsset {
  src: string;
  alt: string;
  isIllustrative: boolean;
  label: string;
}

export const MEDIA = {
  heroWorkshop: {
    src: heroWorkshop,
    alt: 'Siuvimo dirbtuvės: siuvėjas rankomis apdoroja tamsiai mėlyną vilnonį švarką šalia siuvimo mašinos ir audinių rietimų',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
  tailoringCraft: {
    src: tailoringCraft,
    alt: 'Drabužių taisymas ir užtrauktuko keitimas siuvimo mašina ant medinio darbo stalo',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
  workwearProduction: {
    src: workwearProduction,
    alt: 'Darbo drabužių, galvos apdangalų ir gerai matomų liemenių siuvimo gamyba cecho aplinkoje',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
  pawnshopCounter: {
    src: pawnshopCounter,
    alt: 'Solidi ir tvarkinga klientų aptarnavimo erdvė su medžio ir vario detalėmis',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
  rentalInterior: {
    src: rentalInterior,
    alt: 'Šviesus ir neutralus patalpų interjeras su aukštais langais ir ąžuolinėmis grindimis',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
  leatherFurCraft: {
    src: leatherFurCraft,
    alt: 'Odinių drabužių ir natūralaus kailio detalių taisymas rankomis naudojant siuvimo įrankius',
    isIllustrative: true,
    label: 'Iliustracinė nuotrauka',
  },
} as const satisfies Record<string, MediaAsset>;

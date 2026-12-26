import { Mail, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';

/**
 * Fiksuota mobilioji kontaktų juosta ekrano apačioje.
 * Laikosi kompaktiško aukščio, kad neuždengtų turinio.
 */
export function MobileContactBar() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 flex md:hidden border-t border-[#E4DFD5]/25 bg-[#18283B]/98 backdrop-blur-md"
      role="region"
      aria-label="Greiti kontaktai"
    >
      <a
        href={BUSINESS.phones[0].href}
        className="flex flex-1 min-h-[52px] items-center justify-center gap-2 border-r border-[#F7F5F0]/15 px-4 text-sm font-semibold text-[#F7F5F0] active:bg-[#22364F]"
      >
        <Phone className="h-4 w-4 text-[#B68B68]" strokeWidth={1.8} />
        <span>Skambinti</span>
      </a>
      <a
        href="#kontaktai"
        className="flex flex-1 min-h-[52px] items-center justify-center gap-2 bg-[#B68B68] px-4 text-sm font-semibold text-[#18283B] active:bg-[#a57b59]"
      >
        <Mail className="h-4 w-4" strokeWidth={1.8} />
        <span>Susisiekti</span>
      </a>
    </div>
  );
}

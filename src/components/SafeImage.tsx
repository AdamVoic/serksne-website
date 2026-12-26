import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  objectPosition?: string;
  showIllustrativeLabel?: boolean;
  illustrativeText?: string;
}

/**
 * Vaizdo komponentas su atsarginiu fonu ir diskretiška iliustracinės nuotraukos žyma.
 */
export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  decoding = 'async',
  objectPosition = 'center center',
  showIllustrativeLabel = false,
  illustrativeText = 'Iliustracinė nuotrauka',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#E4DFD5] text-[#18283B]/70 px-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="h-7 w-7 mb-2 text-[#B68B68]" strokeWidth={1.5} />
        <span className="text-xs font-medium leading-relaxed max-w-[26ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E4DFD5] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {showIllustrativeLabel && (
        <span className="pointer-events-none absolute bottom-3 left-3 bg-[#18283B]/75 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F7F5F0] backdrop-blur-[2px]">
          {illustrativeText}
        </span>
      )}
    </div>
  );
}

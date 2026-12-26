interface BrandLogoProps {
  variant?: 'dark' | 'light';
  compact?: boolean;
  showSubtitle?: boolean;
  className?: string;
}

/**
 * Individualus UAB „Šerkšnė“ logotipas su geometrine raidės Š monograma
 * ir subtiliomis tekstilinės siūlės detalėmis.
 */
export function BrandLogo({
  variant = 'dark',
  compact = false,
  showSubtitle = false,
  className = '',
}: BrandLogoProps) {
  const isLight = variant === 'light';
  const primaryText = isLight ? 'text-[#F7F5F0]' : 'text-[#18283B]';
  const subtitleText = isLight ? 'text-[#C8C3B8]' : 'text-[#5A626A]';
  const markBg = isLight ? '#F7F5F0' : '#18283B';
  const markLetter = isLight ? '#18283B' : '#F7F5F0';
  const markCopper = '#B68B68';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 34 : 38}
        height={compact ? 34 : 38}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="8" fill={markBg} />
        <rect
          x="6"
          y="6"
          width="52"
          height="52"
          rx="5"
          stroke={markCopper}
          strokeWidth="1.3"
          strokeDasharray="3.2 2.6"
          opacity="0.72"
        />
        <path
          d="M23.5 17.5L32 23.5L40.5 17.5"
          stroke={markCopper}
          strokeWidth="2.9"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M40 31.2C38.6 28.8 35.9 27.6 32.1 27.6C26.9 27.6 23.6 30.1 23.6 33.8C23.6 37.3 26.2 38.9 32.2 40.1C37.4 41.1 39.2 42.3 39.2 44.8C39.2 47.6 36.4 49.4 31.9 49.4C28.1 49.4 25.1 48.1 23.3 45.7"
          stroke={markLetter}
          strokeWidth="3.3"
          strokeLinecap="square"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-sans font-bold tracking-[0.16em] whitespace-nowrap shrink-0 ${primaryText} ${
            compact ? 'text-[15px]' : 'text-[17px]'
          }`}
        >
          ŠERKŠNĖ
        </span>
        {showSubtitle && (
          <span
            className={`mt-1.5 text-[10px] font-medium tracking-[0.22em] whitespace-nowrap shrink-0 ${subtitleText}`}
          >
            UAB · KAUNAS
          </span>
        )}
      </span>
    </span>
  );
}

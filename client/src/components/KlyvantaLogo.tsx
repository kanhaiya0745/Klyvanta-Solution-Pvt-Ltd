export function KlyvantaLogo({
  variant = 'light',
  compact = false,
}: {
  variant?: 'light' | 'dark';
  compact?: boolean;
}) {
  const isDark = variant === 'dark';
  const kColor = isDark ? '#FFFFFF' : '#181A1F';
  const textPrimary = isDark ? 'text-white' : 'text-[#181A1F]';
  const textSub = isDark ? 'text-white/65' : 'text-[#52555E]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="36"
        height="32"
        viewBox="0 0 110 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <path d="M26 18H40V52L26 60V18Z" fill={kColor} />
        <path d="M26 69L40 61V84H26V69Z" fill={kColor} />
        <path d="M40 42L66 18H83L49 50L40 55V42Z" fill={kColor} />
        <path d="M51 60L67 51L92 84H72L51 60Z" fill={kColor} />
        <path
          d="M12 69C6 58 29 39 58 26C80 16 97 15 99 24C101 34 84 51 56 64C32 75 16 76 12 69ZM22 65C26 70 40 66 57 58C77 48 91 34 89 27C87 21 72 24 55 32C34 42 18 59 22 65Z"
          fill="#E5481E"
        />
        <rect x="86" y="13" width="6.5" height="6.5" rx="1" fill="#E5481E" />
        <rect x="94" y="6" width="6" height="6" rx="1" fill="#E5481E" />
        <rect x="94" y="19" width="6.5" height="6.5" rx="1" fill="#E5481E" />
        <rect x="87" y="25" width="6.5" height="6.5" rx="1" fill="#E5481E" />
        <rect x="102" y="13" width="5.5" height="5.5" rx="1" fill="#E5481E" />
      </svg>

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[16px] font-bold tracking-tight ${textPrimary}`}>
            Klyvanta Solution
          </span>
          <span className={`mt-1 text-[11px] font-medium ${textSub}`}>
            AC &amp; HVAC Solutions
          </span>
        </span>
      )}
    </span>
  );
}

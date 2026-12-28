export function KlyvantaLogo({
  variant = 'light',
  compact = false,
}: {
  variant?: 'light' | 'dark';
  compact?: boolean;
}) {
  const isDark = variant === 'dark';

  const markAndWordmark = (
    <span className="inline-flex items-center gap-1.5 select-none">
      <img
        src="/images/klyvanta-logo.png"
        alt=""
        aria-hidden="true"
        className="h-12 w-auto shrink-0 object-contain sm:h-[52px]"
      />

      {!compact && (
        <span className="flex flex-col justify-center leading-none">
          <span className="font-display text-[21px] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#0A2558] sm:text-[22px]">
            lyvanta
          </span>
          <span className="font-display text-[15px] font-bold leading-[1.15] tracking-[-0.015em] text-[#0A2558]">
            Solution
          </span>
          <span className="font-display text-[10.5px] font-bold leading-[1.2] tracking-[0.04em] text-[#F26A1B] uppercase">
            Pvt Ltd
          </span>
        </span>
      )}
    </span>
  );

  return (
    <span aria-label="Klyvanta Solution Pvt Ltd" className="inline-flex items-center">
      {isDark ? (
        <span className="inline-flex items-center rounded-xl bg-white px-3 py-2 shadow-sm">
          {markAndWordmark}
        </span>
      ) : (
        markAndWordmark
      )}
    </span>
  );
}

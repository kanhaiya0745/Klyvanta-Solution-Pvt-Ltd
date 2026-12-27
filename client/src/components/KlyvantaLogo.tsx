export function KlyvantaLogo({
  variant = 'light',
  compact = false,
}: {
  variant?: 'light' | 'dark';
  compact?: boolean;
}) {
  const isDark = variant === 'dark';
  const textPrimary = isDark ? 'text-white' : 'text-[#0A2558]';
  const textSub = isDark ? 'text-white/75' : 'text-[#52555E]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {isDark ? (
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white p-1">
          <img
            src="/images/klyvanta-logo.png"
            alt="Klyvanta Solutions Pvt Ltd"
            className="h-full w-full object-contain"
          />
        </span>
      ) : (
        <img
          src="/images/klyvanta-logo.png"
          alt="Klyvanta Solutions Pvt Ltd"
          className="h-10 w-auto shrink-0 object-contain"
        />
      )}

      {!compact && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[17px] font-bold tracking-tight ${textPrimary}`}>
            Klyvanta Solutions
          </span>
          <span className={`mt-1 text-[12px] font-medium ${textSub}`}>
            Pvt Ltd
          </span>
        </span>
      )}
    </span>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { useState } from 'react';

const SOLUTION_CHARS = Array.from('Solution');
const PVT_LTD_CHARS = Array.from('PVT LTD');
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function KlyvantaLogo({
  variant = 'light',
  compact = false,
}: {
  variant?: 'light' | 'dark';
  compact?: boolean;
}) {
  const isDark = variant === 'dark';
  const prefersReduced = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  const replay = () => {
    if (!prefersReduced) {
      setReplayKey((k) => k + 1);
    }
  };

  const markAndWordmark = (
    <span
      onMouseEnter={replay}
      className="inline-flex items-center gap-1.5 select-none"
    >
      <img
        src="/images/klyvanta-logo.png"
        alt=""
        aria-hidden="true"
        className="h-12 w-auto shrink-0 object-contain sm:h-[52px]"
      />

      {!compact && (
        <span className="flex flex-col justify-center leading-none">
          {/* Anchor brand word: solid, steady, crisp */}
          <span className="font-display text-[21px] font-extrabold leading-[0.98] tracking-[-0.03em] text-[#0A2558] sm:text-[22px]">
            lyvanta
          </span>

          {/* Animated "Solution": staggered masked letter reveal + periodic orange sheen */}
          <span
            key={`sol-${replayKey}`}
            aria-hidden="true"
            className="inline-flex overflow-hidden py-[1px] font-display text-[15px] font-bold leading-[1.15] tracking-[-0.015em]"
          >
            {prefersReduced ? (
              <span className="text-[#0A2558]">Solution</span>
            ) : (
              SOLUTION_CHARS.map((ch, idx) => (
                <motion.span
                  key={`${replayKey}-s-${idx}`}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.48,
                    delay: 0.1 + idx * 0.045,
                    ease: EASE_OUT,
                  }}
                  className="logo-shimmer inline-block"
                  style={{ animationDelay: `${0.8 + idx * 0.04}s` }}
                >
                  {ch}
                </motion.span>
              ))
            )}
          </span>

          {/* Animated "PVT LTD": staggered letter-spacing settle + sweeping orange accent rule */}
          <span className="relative inline-flex flex-col items-start">
            <span
              key={`pvt-${replayKey}`}
              aria-hidden="true"
              className="inline-flex overflow-hidden py-[1px] font-display text-[10.5px] font-bold leading-[1.2] text-[#F26A1B]"
            >
              {prefersReduced ? (
                <span className="tracking-[0.06em]">PVT LTD</span>
              ) : (
                PVT_LTD_CHARS.map((ch, idx) => (
                  <motion.span
                    key={`${replayKey}-p-${idx}`}
                    initial={{ y: '110%', opacity: 0, letterSpacing: '0.2em' }}
                    animate={{ y: '0%', opacity: 1, letterSpacing: '0.06em' }}
                    transition={{
                      duration: 0.42,
                      delay: 0.42 + idx * 0.04,
                      ease: EASE_OUT,
                    }}
                    className="inline-block"
                  >
                    {ch === ' ' ? '\u00A0' : ch}
                  </motion.span>
                ))
              )}
            </span>

            {!prefersReduced && (
              <motion.span
                key={`rule-${replayKey}`}
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0.9 }}
                animate={{ scaleX: [0, 1, 1, 0], opacity: [0.9, 1, 1, 0] }}
                transition={{
                  duration: 1.6,
                  delay: 0.65,
                  times: [0, 0.35, 0.78, 1],
                  ease: EASE_OUT,
                }}
                className="mt-[1px] h-[1.5px] w-full origin-left bg-[#F26A1B]"
              />
            )}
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

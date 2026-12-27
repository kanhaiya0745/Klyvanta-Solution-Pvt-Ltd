import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const LOUVER_EASE = [0.16, 1, 0.3, 1] as const;

/** Masked editorial text line reveal — rises cleanly from baseline clip */
export function MaskLine({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '108%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, delay, ease: LOUVER_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Immediate mount masked reveal for above-the-fold hero lines */
export function HeroLine({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.85, delay, ease: LOUVER_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Architectural sliding-louver clip-path image reveal + optional subtle parallax */
export function CurtainFrame({
  src,
  alt,
  className = '',
  imgClassName = '',
  parallax = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-6%', '6%'] : ['0%', '0%']);

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: 'inset(14% 0% 0% 0%)', opacity: 0.85 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: LOUVER_EASE }}
      className={`relative overflow-hidden bg-[#E5E2DB] ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={parallax ? { y, scale: 1.12 } : undefined}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

/** Razor-sharp horizontal hairline rule that draws left-to-right on view */
export function HairlineRule({
  className = '',
  delay = 0,
  dark = false,
}: {
  className?: string;
  delay?: number;
  dark?: boolean;
}) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.75, delay, ease: LOUVER_EASE }}
      className={`h-px w-full origin-left ${dark ? 'bg-[#F5F3EF]/18' : 'bg-[#DDD9D0]'} ${className}`}
    />
  );
}

/** Subtle architectural panel entrance (clip + opacity, no bouncy float) */
export function ArchitecturalReveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, clipPath: 'inset(0% 0% 10% 0%)' }}
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: LOUVER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Tactile dual-label sliding button effect on hover */
export function SlideLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex h-[1.25em] overflow-hidden leading-[1.25em]">
      <span className="inline-flex items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-flex translate-y-full items-center gap-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
      >
        {children}
      </span>
    </span>
  );
}

/** Monumental monospaced counter for stats strip */
export function MonumentalCounter({
  value,
  suffix,
  label,
  index,
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1250;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(Math.round(value * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <div
      ref={ref}
      className="flex flex-col justify-between px-6 py-10 sm:px-8 sm:py-12"
    >
      <span className="font-mono text-[11px] tracking-[0.14em] text-[#F5F3EF]/45 uppercase">
        [0{index + 1}]
      </span>
      <div className="mt-8 font-display text-5xl font-medium tracking-[-0.04em] text-[#F5F3EF] sm:text-6xl lg:text-7xl">
        {display}
        <span className="text-[#E5481E]">{suffix}</span>
      </div>
      <div className="mt-3 text-sm font-medium text-[#F5F3EF]/70">{label}</div>
    </div>
  );
}

/** Hairline scroll progress indicator pinned below navbar */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none h-[2px] w-full origin-left bg-[#E5481E]"
    />
  );
}

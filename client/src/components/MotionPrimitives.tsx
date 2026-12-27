import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';

export const LOUVER_EASE = [0.16, 1, 0.3, 1] as const;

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
        transition={{ duration: 0.65, delay, ease: LOUVER_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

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
        initial={{ y: '108%' }}
        animate={{ y: '0%' }}
        transition={{ duration: 0.75, delay, ease: LOUVER_EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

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
  const y = useTransform(scrollYProgress, [0, 1], parallax ? ['-5%', '5%'] : ['0%', '0%']);

  return (
    <motion.div
      ref={ref}
      initial={{ clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.9 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.75, ease: LOUVER_EASE }}
      className={`relative overflow-hidden rounded-2xl bg-[#EAE8E2] ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={parallax ? { y, scale: 1.1 } : undefined}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </motion.div>
  );
}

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
      transition={{ duration: 0.65, delay, ease: LOUVER_EASE }}
      className={`h-px w-full origin-left ${dark ? 'bg-white/15' : 'bg-[#E5E5E0]'} ${className}`}
    />
  );
}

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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: LOUVER_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SlideLabel({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-flex h-[1.3em] overflow-hidden leading-[1.3em]">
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

export function MonumentalCounter({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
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
    <div ref={ref} className="flex flex-col items-start px-6 py-9 sm:px-8 sm:py-11">
      <div className="font-display text-5xl font-bold tracking-tight text-white tabular-nums sm:text-6xl">
        {display}
        <span className="text-[#E5481E]">{suffix}</span>
      </div>
      <div className="mt-2 text-base font-medium text-white/75">{label}</div>
    </div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="pointer-events-none h-[2.5px] w-full origin-left bg-[#E5481E]"
    />
  );
}

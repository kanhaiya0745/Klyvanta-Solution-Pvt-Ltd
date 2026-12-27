import { Link } from 'react-router-dom';
import { HairlineRule, HeroLine } from './MotionPrimitives';

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  bgImage,
}: {
  eyebrow?: string;
  title: string;
  subtitle: string;
  breadcrumb: string;
  bgImage?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-[#DDD9D0] bg-[#F5F3EF]">
      <div className="surface-hairline-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-[1440px] px-5 pt-14 pb-12 sm:px-8 lg:pt-20 lg:pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-[#595B60] uppercase">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2">
            <Link to="/" className="transition hover:text-[#111214]">
              Home
            </Link>
            <span className="text-[#B9B4A8]">/</span>
            <span className="text-[#111214]">{breadcrumb}</span>
          </nav>
          {eyebrow && (
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-[#E5481E]" />
              {eyebrow}
            </span>
          )}
        </div>

        <HairlineRule className="mt-5 mb-10" />

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className={bgImage ? 'lg:col-span-8' : 'lg:col-span-9'}>
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[0.98] font-medium tracking-[-0.04em] text-[#111214]">
              <HeroLine>{title}</HeroLine>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#45474B] sm:text-lg">
              {subtitle}
            </p>
          </div>
          {bgImage && (
            <div className="hidden lg:col-span-4 lg:block">
              <div className="aspect-[16/9] overflow-hidden border border-[#DDD9D0] bg-[#111214]">
                <img src={bgImage} alt="" aria-hidden="true" className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

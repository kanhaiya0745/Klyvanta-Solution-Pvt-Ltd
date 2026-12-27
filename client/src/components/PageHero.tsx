import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HeroLine } from './MotionPrimitives';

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
    <section className="relative overflow-hidden border-b border-[#E5E5E0] bg-[#FAFAF8]">
      <div className="surface-hairline-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-sm text-[#6B6F79]">
          <Link to="/" className="transition hover:text-[#181A1F]">
            Home
          </Link>
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
          <span className="font-medium text-[#181A1F]">{breadcrumb}</span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className={bgImage ? 'lg:col-span-7' : 'lg:col-span-9'}>
            {eyebrow && (
              <span className="mb-3 inline-block rounded-full bg-[#EBF2F7] px-3.5 py-1 text-xs font-semibold text-[#1E4D6B]">
                {eyebrow}
              </span>
            )}
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#181A1F] sm:text-4xl lg:text-5xl">
              <HeroLine>{title}</HeroLine>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#52555E] sm:text-lg">
              {subtitle}
            </p>
          </div>
          {bgImage && (
            <div className="hidden lg:col-span-5 lg:block">
              <div className="aspect-[16/9] overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-sm">
                <img src={bgImage} alt="" aria-hidden="true" className="h-full w-full object-cover" />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

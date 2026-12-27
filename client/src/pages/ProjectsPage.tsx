import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal, CurtainFrame } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';

export function ProjectsPage() {
  const { data } = useSiteData();

  return (
    <>
      <PageHero
        eyebrow="Where We Work"
        title="Projects & Spaces Served"
        subtitle="Homes, offices and industrial sites we have cooled and powered."
        breadcrumb="Projects"
        bgImage="/images/hvac/hero-vrf-rooftop.jpg"
      />

      <section className="border-b border-[#E5E5E0] bg-white py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#1E4D6B]">Sectors Served</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
              Spaces we cool and power
            </h2>
            <p className="mt-2 text-base text-[#52555E]">
              We work across residential, commercial and industrial sites.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {data.spacesServed.map((space, idx) => (
              <ArchitecturalReveal
                key={space.slug}
                delay={idx * 0.04}
                className="flex items-center gap-3.5 rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <DynamicIcon name={space.iconName} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-semibold text-[#181A1F]">
                  {space.label}
                </h3>
              </ArchitecturalReveal>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2">
            {data.services.slice(0, 4).map((service) => (
              <div
                key={service.slug}
                className="overflow-hidden rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8]"
              >
                {service.imageUrl && (
                  <CurtainFrame
                    src={service.imageUrl}
                    alt={service.title}
                    parallax
                    className="aspect-[16/10] rounded-none"
                  />
                )}
                <div className="p-6">
                  <span className="text-xs font-semibold text-[#1E4D6B]">{service.category}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#181A1F]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#52555E]">{service.shortDescription}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#EBF2F7]/65 py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#1E4D6B]">Customer Reviews</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
              What our customers say
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.testimonials.map((t, idx) => (
              <ArchitecturalReveal
                key={t.slug}
                delay={idx * 0.07}
                className="flex flex-col rounded-2xl border border-[#D4DFE8] bg-white p-6 shadow-sm"
              >
                <div className="flex items-center gap-3.5">
                  <img
                    src={t.avatarUrl}
                    alt={t.clientName}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover ring-2 ring-[#EBF2F7]"
                  />
                  <div>
                    <h3 className="font-display text-base font-bold text-[#181A1F]">
                      {t.clientName}
                    </h3>
                    <p className="text-xs text-[#52555E]">{t.location}</p>
                  </div>
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-[#52555E] sm:text-base">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </ArchitecturalReveal>
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

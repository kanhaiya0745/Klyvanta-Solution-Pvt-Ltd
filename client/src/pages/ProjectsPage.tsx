import { ArrowUpRight } from 'lucide-react';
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
        eyebrow="Spaces & Sectors"
        title="Projects"
        subtitle="Homes, offices and industrial sites we have cooled and powered."
        breadcrumb="Projects"
        bgImage="/images/hvac/hero-vrf-rooftop.jpg"
      />

      <section className="border-b border-[#DDD9D0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
            [ Applications &middot; 08 ]
          </span>
          <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-[#111214]">
            Spaces we cool and power
          </h2>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#DDD9D0] sm:grid-cols-2 lg:grid-cols-4">
            {data.spacesServed.map((space, idx) => (
              <ArchitecturalReveal
                key={space.slug}
                delay={idx * 0.04}
                className="flex flex-col justify-between border-r border-b border-[#DDD9D0] p-7 transition hover:bg-[#F5F3EF]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] text-[#E5481E]">0{idx + 1}</span>
                  <DynamicIcon name={space.iconName} className="h-5 w-5 text-[#111214]" />
                </div>
                <h3 className="mt-10 font-display text-xl font-medium text-[#111214]">
                  {space.label}
                </h3>
              </ArchitecturalReveal>
            ))}
          </div>

          {/* Asymmetric Architectural Photo Pairs */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
            {data.services.slice(0, 4).map((service, idx) => (
              <div key={service.slug} className="flex flex-col">
                {service.imageUrl && (
                  <CurtainFrame
                    src={service.imageUrl}
                    alt={service.title}
                    parallax
                    className="aspect-[16/10] border border-[#DDD9D0]"
                  />
                )}
                <div className="mt-4 flex items-baseline justify-between border-b border-[#DDD9D0] pb-3">
                  <h3 className="font-display text-2xl font-medium text-[#111214]">
                    {service.title}
                  </h3>
                  <span className="font-mono text-[10.5px] text-[#717378]">0{idx + 1}</span>
                </div>
                <p className="mt-2.5 text-sm text-[#45474B]">{service.shortDescription}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#DCE8F0]/45 py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#1E4D6B] uppercase">
            [ Client Voices ]
          </span>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#111214] sm:text-4xl">
            What clients say
          </h2>

          <div className="mt-10 divide-y divide-[#C5D5E0] border-y border-[#C5D5E0]">
            {data.testimonials.map((t) => (
              <article
                key={t.slug}
                className="grid grid-cols-1 gap-6 py-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-center gap-4 lg:col-span-3">
                  <img
                    src={t.avatarUrl}
                    alt={t.clientName}
                    loading="lazy"
                    className="h-14 w-14 object-cover grayscale"
                  />
                  <div>
                    <h3 className="font-display text-base font-medium text-[#111214]">
                      {t.clientName}
                    </h3>
                    <p className="font-mono text-[10.5px] text-[#595B60] uppercase">
                      {t.location}
                    </p>
                  </div>
                </div>
                <blockquote className="font-serif text-2xl italic leading-snug text-[#111214] sm:text-3xl lg:col-span-9">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
              </article>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#111214] px-8 py-4 text-sm font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
            >
              <span>Get a free quote</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

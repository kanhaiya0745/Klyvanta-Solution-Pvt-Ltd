import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal, HairlineRule } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';

export function AboutPage() {
  const { data } = useSiteData();

  return (
    <>
      <PageHero
        eyebrow={data.company.registrationNote}
        title="About Klyvanta"
        subtitle="Who we are, what we believe in and the people behind the work."
        breadcrumb="About"
      />

      <section className="border-b border-[#DDD9D0] bg-white py-20 lg:py-26">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
                [ Overview ]
              </span>
              <p className="mt-4 font-serif text-2xl italic text-[#111214]">
                {data.company.motto}
              </p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#111214] sm:text-5xl">
                {data.company.aboutHeading}
              </h2>
              <p className="mt-6 text-base leading-[1.75] text-[#45474B]">
                {data.company.aboutParagraph1}
              </p>
              <p className="mt-4 text-base leading-[1.75] text-[#45474B]">
                {data.company.aboutParagraph2}
              </p>
            </div>
          </div>

          <HairlineRule className="my-16" />

          <div className="grid grid-cols-1 divide-y divide-[#DDD9D0] md:grid-cols-3 md:divide-x md:divide-y-0">
            {data.pillars.map((pillar, idx) => (
              <ArchitecturalReveal
                key={pillar.slug}
                delay={idx * 0.08}
                className="py-8 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0"
              >
                <span className="font-mono text-xs text-[#E5481E]">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-medium text-[#111214]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#45474B] sm:text-[15px]">
                  {pillar.description}
                </p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery-Style Directors Directory */}
      <section id="team" className="scroll-mt-24 bg-[#F5F3EF] py-20 lg:py-26">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border-b border-[#DDD9D0] pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
                [ Leadership &middot; 04 ]
              </span>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-[#111214]">
                Meet our directors
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#45474B]">
              Meet the team guiding our technical work, business operations and day-to-day coordination.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-4">
            {data.directors.map((director, idx) => (
              <ArchitecturalReveal key={director.slug} delay={idx * 0.06} className="group flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#DDD9D0] bg-[#E5E2DB]">
                  <img
                    src={director.photoUrl}
                    alt={director.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                </div>
                <div className="mt-5 flex items-baseline justify-between border-b border-[#DDD9D0] pb-3">
                  <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#E5481E] uppercase">
                    {director.role}
                  </span>
                  <span className="font-mono text-[10.5px] text-[#717378]">0{idx + 1}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#111214]">
                  {director.name}
                </h3>
                <p className="mt-1.5 font-mono text-[11px] leading-snug text-[#1E4D6B]">
                  {director.qualification}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#45474B]">{director.bio}</p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#DDD9D0] bg-white py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-medium tracking-[-0.03em] text-[#111214] sm:text-4xl">
              Ready to cool your space?
            </h2>
            <p className="mt-2 text-sm text-[#45474B]">
              Tell us about your requirement and get a free site survey and quote.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#111214] px-8 py-4 text-sm font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
          >
            <span>Get a free quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

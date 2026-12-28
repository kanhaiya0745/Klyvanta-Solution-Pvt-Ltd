import { ArrowRight, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';

export function AboutPage() {
  const { data } = useSiteData();

  return (
    <>
      <PageHero
        eyebrow={data.company.registrationNote}
        title="About Klyvanta Solution"
        subtitle="Who we are, what we believe in and the people behind the work."
        breadcrumb="About Us"
      />

      <section className="border-b border-[#E5E5E0] bg-white py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold leading-tight text-[#181A1F] sm:text-4xl">
              {data.company.aboutHeading}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#52555E]">
              {data.company.aboutParagraph1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#52555E]">
              {data.company.aboutParagraph2}
            </p>
            <p className="mt-6 font-display text-lg font-semibold italic text-[#E5481E]">
              {data.company.motto}
            </p>
            {(data.company.cin?.trim() ||
              data.company.gstin?.trim() ||
              data.company.pan?.trim() ||
              data.company.tan?.trim()) && (
              <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-5 sm:grid-cols-2">
                {data.company.cin?.trim() && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B6F79]">
                      Corporate Identity Number (CIN)
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tracking-wide text-[#181A1F] tabular-nums">
                      {data.company.cin}
                    </dd>
                  </div>
                )}
                {data.company.gstin?.trim() && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B6F79]">
                      GST Identification Number (GSTIN)
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tracking-wide text-[#181A1F] tabular-nums">
                      {data.company.gstin}
                    </dd>
                  </div>
                )}
                {data.company.pan?.trim() && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B6F79]">
                      Permanent Account Number (PAN)
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tracking-wide text-[#181A1F] tabular-nums">
                      {data.company.pan}
                    </dd>
                  </div>
                )}
                {data.company.tan?.trim() && (
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#6B6F79]">
                      Tax Deduction Account Number (TAN)
                    </dt>
                    <dd className="mt-1 font-mono text-sm font-semibold tracking-wide text-[#181A1F] tabular-nums">
                      {data.company.tan}
                    </dd>
                  </div>
                )}
              </dl>
            )}
          </div>

          <div className="space-y-4 lg:col-span-6">
            {data.pillars.map((pillar, idx) => (
              <ArchitecturalReveal
                key={pillar.slug}
                delay={idx * 0.08}
                className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#181A1F]">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52555E] sm:text-base">
                  {pillar.description}
                </p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Directors in Warm Full Color */}
      <section id="team" className="scroll-mt-24 bg-[#FAFAF8] py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#E5481E]">Our Leadership</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
              Meet our directors
            </h2>
            <p className="mt-2 text-base text-[#52555E]">
              Meet the team guiding our technical work, business operations and day-to-day coordination.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
            {data.directors.map((director, idx) => (
              <ArchitecturalReveal
                key={director.slug}
                delay={idx * 0.06}
                className="group overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-sm"
              >
                <div className="aspect-[4/4.5] w-full overflow-hidden bg-[#F2F1EC]">
                  <img
                    src={director.photoUrl}
                    alt={director.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold text-[#E5481E]">{director.role}</span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#181A1F]">
                    {director.name}
                  </h3>
                  <div className="mt-2.5 inline-flex items-start gap-2 rounded-lg bg-[#EBF2F7] px-2.5 py-1.5 text-xs font-medium text-[#1E4D6B]">
                    <GraduationCap className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>{director.qualification}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#52555E]">{director.bio}</p>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-[#E5E5E0] bg-white py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#181A1F]">
              Ready to cool your space?
            </h2>
            <p className="mt-2 text-base text-[#52555E]">
              Tell us about your requirement and get a free site survey and quote.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
          >
            <span>Get a Free Quote</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

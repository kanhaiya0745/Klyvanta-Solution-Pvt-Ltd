import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { ApplicationModal } from '../components/ApplicationModal';
import { ArchitecturalReveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';
import type { JobOpeningItem } from '../types/site';

export function CareersPage() {
  const { data } = useSiteData();
  const [selectedJob, setSelectedJob] = useState<JobOpeningItem | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Join Our Team"
        title="Build Your Career with Klyvanta Solution"
        subtitle="Join our growing team!"
        breadcrumb="Careers"
        bgImage="/images/hvac/hero-commercial.jpg"
      />

      <section className="border-b border-[#DDD9D0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <p className="max-w-3xl font-serif text-2xl italic leading-snug text-[#111214] sm:text-3xl">
            At {data.company.legalName}, our people are the foundation of our success. We are
            looking for talented, dedicated and motivated professionals who are passionate about
            their work and eager to grow with us.
          </p>

          <div className="mt-16">
            <div className="border-b border-[#DDD9D0] pb-4 font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
              [ Current Job Openings &middot; 0{data.jobOpenings.length} ]
            </div>

            <div className="divide-y divide-[#DDD9D0] border-b border-[#DDD9D0]">
              {data.jobOpenings.map((job, idx) => (
                <ArchitecturalReveal key={job.slug} delay={idx * 0.05} className="py-10">
                  <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-4">
                      <span className="font-mono text-[11px] text-[#717378]">
                        0{idx + 1} / {job.department}
                      </span>
                      <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#111214]">
                        {job.title}
                      </h2>
                      <p className="mt-2 font-mono text-xs text-[#595B60] uppercase">
                        {job.location}
                      </p>
                      <button
                        type="button"
                        onClick={() => setSelectedJob(job)}
                        className="mt-6 inline-flex items-center gap-2 bg-[#111214] px-6 py-3 text-xs font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
                      >
                        <span>Apply Now</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                      <div>
                        <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-[#595B60] uppercase">
                          {job.eligibilityHeading}
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#45474B]">
                          {job.eligibility.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1 w-1 shrink-0 bg-[#E5481E]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-mono text-[10.5px] tracking-[0.14em] text-[#595B60] uppercase">
                          Required Skills
                        </h3>
                        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-[#45474B]">
                          {job.skills.map((item) => (
                            <li key={item} className="flex gap-2.5">
                              <span className="mt-2 h-1 w-1 shrink-0 bg-[#111214]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        {job.experienceNote && (
                          <p className="mt-4 font-mono text-[11px] text-[#1E4D6B] uppercase">
                            Experience: {job.experienceNote}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </ArchitecturalReveal>
              ))}
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="border border-[#DDD9D0] bg-[#F5F3EF] p-8 lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#595B60] uppercase">
                [ Why Join Us ]
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#111214]">
                Why Join Klyvanta Solution?
              </h2>
              <ul className="mt-6 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
                {data.careerBenefits.map((b, i) => (
                  <li key={b} className="flex items-baseline gap-4 py-3.5 text-sm text-[#111214]">
                    <span className="font-mono text-[10.5px] text-[#E5481E]">0{i + 1}</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#111214] p-8 text-[#F5F3EF] lg:col-span-6">
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#E5481E] uppercase">
                [ How to Apply ]
              </span>
              <p className="mt-4 text-sm text-[#F5F3EF]/75">
                Send your updated resume or work experience details to:
              </p>
              <a
                href={`mailto:${data.company.email}`}
                className="mt-2 block break-all font-mono text-sm text-white underline underline-offset-4 transition hover:text-[#E5481E]"
              >
                {data.company.email}
              </a>

              <div className="mt-6 border-t border-[#F5F3EF]/15 pt-5">
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-[#F5F3EF]/50 uppercase">
                  Email subject
                </div>
                <ul className="mt-3 space-y-2 text-sm text-[#F5F3EF]/85">
                  {data.careerEmailSubjects.map((subject) => (
                    <li key={subject}>
                      <a
                        href={`mailto:${data.company.email}?subject=${encodeURIComponent(subject)}`}
                        className="transition hover:text-[#E5481E]"
                      >
                        &rarr; {subject}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 font-serif text-xl italic text-[#E5481E]">
                Grow Together with {data.company.legalName}!
              </p>
            </div>
          </div>
        </div>
      </section>

      <ApplicationModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </>
  );
}

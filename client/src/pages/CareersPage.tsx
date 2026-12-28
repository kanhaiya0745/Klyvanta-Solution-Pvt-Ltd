import { ArrowRight, Briefcase, CheckCircle2, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import { ApplicationModal, JobApplicationForm } from '../components/ApplicationModal';
import { ArchitecturalReveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';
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

      <section className="border-b border-[#E5E5E0] bg-white py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <p className="rounded-2xl border border-[#DCE5EC] bg-[#EBF2F7] p-6 text-base leading-relaxed text-[#181A1F] sm:text-lg">
            At {data.company.legalName}, our people are the foundation of our success. We are
            looking for talented, dedicated and motivated professionals who are passionate about
            their work and eager to grow with us.
          </p>

          <div className="mt-12">
            <h2 className="font-display text-3xl font-bold text-[#181A1F]">
              Current Job Openings
            </h2>

            <div className="mt-6 space-y-6">
              {data.jobOpenings.map((job, idx) => (
                <ArchitecturalReveal
                  key={job.slug}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-6 sm:p-7"
                >
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E5E5E0] pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                        <DynamicIcon name={job.iconName} className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#181A1F]">
                          {job.title}
                        </h3>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs font-medium text-[#52555E]">
                          <span className="inline-flex items-center gap-1">
                            <Briefcase className="h-3.5 w-3.5 text-[#E5481E]" />
                            {job.department}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3.5 w-3.5 text-[#1E4D6B]" />
                            {job.location}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedJob(job)}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
                    >
                      <span>Apply for This Job</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#181A1F]">
                        {job.eligibilityHeading}
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#52555E]">
                        {job.eligibility.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D6B]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-[#181A1F]">
                        Required Skills
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#52555E]">
                        {job.skills.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {job.experienceNote && (
                    <p className="mt-4 inline-block rounded-lg bg-[#EBF2F7] px-3 py-1.5 text-xs font-semibold text-[#1E4D6B]">
                      Experience: {job.experienceNote}
                    </p>
                  )}
                </ArchitecturalReveal>
              ))}
            </div>
          </div>

          {/* Dedicated On-Page Job Application Form */}
          <div id="apply" className="mt-14 scroll-mt-24 rounded-2xl border border-[#E5E5E0] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#181A1F] sm:text-3xl">
              Apply Online Now
            </h2>
            <p className="mt-2 text-sm text-[#52555E]">
              Fill out the form below with your Resume / CV link. Your application goes straight to our hiring team at {data.company.email}.
            </p>
            <div className="mt-6">
              <JobApplicationForm />
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            <div className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-7">
              <h2 className="font-display text-2xl font-bold text-[#181A1F]">
                Why Join Klyvanta Solution?
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-[#52555E] sm:text-base">
                {data.careerBenefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4D6B]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#181A1F] p-7 text-white">
              <h2 className="font-display text-2xl font-bold">How to Apply</h2>
              <p className="mt-2 text-sm text-white/75">
                Send your updated resume or work experience details to:
              </p>
              <a
                href={`mailto:${data.company.email}`}
                className="mt-3 inline-flex items-center gap-2 break-all rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#E5481E]" />
                {data.company.email}
              </a>

              <h3 className="mt-5 text-xs font-semibold text-white/60 uppercase">Email subject</h3>
              <ul className="mt-2 space-y-1.5 text-sm text-white/85">
                {data.careerEmailSubjects.map((subject) => (
                  <li key={subject}>
                    <a
                      href={`mailto:${data.company.email}?subject=${encodeURIComponent(subject)}`}
                      className="transition hover:text-[#E5481E]"
                    >
                      &bull; {subject}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm font-semibold text-[#E5481E]">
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

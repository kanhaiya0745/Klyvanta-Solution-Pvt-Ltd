import { ArrowRight, HeartHandshake, Leaf, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';

const CSR_PILLARS = [
  {
    icon: Leaf,
    title: 'Energy-Efficient Cooling',
    description:
      'We recommend right-sized systems that cool effectively without wasting power — helping homes, offices, and industries lower electricity consumption.',
  },
  {
    icon: ShieldCheck,
    title: 'Responsible & Safe Operations',
    description:
      'Our leadership oversees legal compliance, transparent financial governance, and proper installation standards to run responsible business operations.',
  },
  {
    icon: Users,
    title: 'Local Skills & Opportunity',
    description:
      'We provide a professional, collaborative working environment in Faridabad with opportunities for learning, hands-on technical growth, and career development.',
  },
  {
    icon: HeartHandshake,
    title: 'Honest, Long-Term Support',
    description:
      'Delivering efficient, reliable, and economical HVAC and electrical solutions with honest advice, clean workmanship, and dependable after-sales support.',
  },
];

export function CsrPage() {
  const { data } = useSiteData();

  return (
    <>
      <PageHero
        eyebrow="Corporate Social Responsibility"
        title="CSR & Responsible Operations"
        subtitle="How Klyvanta Solution Pvt Ltd approaches sustainability, people, safety, and transparent governance."
        breadcrumb="CSR"
        bgImage="/images/hvac/hero-commercial.jpg"
      />

      <section className="border-b border-[#E5E5E0] bg-white py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <span className="text-sm font-semibold text-[#1E4D6B]">Our Commitment</span>
            <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#181A1F] sm:text-4xl">
              {data.company.motto}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#52555E]">
              As a registered company (MCA approved), {data.company.name} focuses on responsible
              business practices across every site we serve — from recommending energy-saving
              systems and maintaining clean workmanship to supporting fair growth for our team.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CSR_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <ArchitecturalReveal
                  key={pillar.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#181A1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52555E] sm:text-base">
                    {pillar.description}
                  </p>
                </ArchitecturalReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#FAFAF8] py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-2xl border border-[#E5E5E0] bg-white p-8 sm:px-10 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#181A1F] sm:text-3xl">
              Interested in CSR or Community Initiatives?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#52555E] sm:text-base">
              Reach out to our team at{' '}
              <a
                href={`mailto:${data.company.email}`}
                className="font-semibold text-[#1E4D6B] underline underline-offset-2 hover:text-[#E5481E]"
              >
                {data.company.email}
              </a>{' '}
              or call {data.company.phones[0]?.displayNumber} to discuss CSR coordination or
              institutional HVAC support.
            </p>
          </div>
          <Link
            to="/contact?service=Other"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
          >
            <span>Contact Us</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

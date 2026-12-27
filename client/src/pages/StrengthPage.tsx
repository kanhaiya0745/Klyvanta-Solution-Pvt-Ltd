import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal, MonumentalCounter } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';

export function StrengthPage() {
  const { data } = useSiteData();

  return (
    <>
      <PageHero
        eyebrow="People & Process"
        title="Our Strength"
        subtitle="The people, process and standards that back every project."
        breadcrumb="Our Strength"
        bgImage="/images/hvac/chiller-plant.jpg"
      />

      <section className="bg-[#181A1F] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 divide-y divide-white/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {data.stats.map((stat) => (
              <MonumentalCounter
                key={stat.slug}
                value={stat.metricValue}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E5E0] bg-white py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#E5481E]">Why Choose Us</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
              Why choose Klyvanta
            </h2>
            <p className="mt-2 text-base text-[#52555E]">
              What you can expect when you work with us.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {data.whyChoose.map((item, idx) => (
              <ArchitecturalReveal
                key={item.slug}
                delay={idx * 0.05}
                className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-6"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <DynamicIcon name={item.iconName} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#181A1F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52555E]">{item.description}</p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-[#FAFAF8] py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <span className="text-sm font-semibold text-[#1E4D6B]">How We Work</span>
          <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
            Simple 4-step process
          </h2>
          <div className="mt-8 space-y-4">
            {data.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="flex flex-col gap-4 rounded-2xl border border-[#E5E5E0] bg-white p-6 sm:flex-row sm:items-center"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#181A1F] font-display text-base font-bold text-white">
                  {step.stepNumber}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#181A1F]">{step.title}</h3>
                  <p className="mt-1 text-sm text-[#52555E] sm:text-base">{step.description}</p>
                </div>
              </div>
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

import { ArrowUpRight } from 'lucide-react';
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
        eyebrow="Standards & Delivery"
        title="Our Strength"
        subtitle="The people, process and standards that back every project."
        breadcrumb="Our Strength"
        bgImage="/images/hvac/chiller-plant.jpg"
      />

      <section className="bg-[#111214] text-[#F5F3EF]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 divide-y divide-[#F5F3EF]/16 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {data.stats.map((stat, idx) => (
              <MonumentalCounter
                key={stat.slug}
                value={stat.metricValue}
                suffix={stat.suffix}
                label={stat.label}
                index={idx}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#DDD9D0] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="mb-10">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
              [ Principles ]
            </span>
            <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-[#111214]">
              Why choose Klyvanta
            </h2>
          </div>

          <div className="grid grid-cols-1 border-t border-l border-[#DDD9D0] md:grid-cols-2 lg:grid-cols-3">
            {data.whyChoose.map((item, idx) => (
              <ArchitecturalReveal
                key={item.slug}
                delay={idx * 0.05}
                className="border-r border-b border-[#DDD9D0] p-8 transition hover:bg-[#F5F3EF]"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#E5481E]">0{idx + 1}</span>
                  <DynamicIcon name={item.iconName} className="h-5 w-5 text-[#111214]" />
                </div>
                <h3 className="mt-8 font-display text-2xl font-medium text-[#111214]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#45474B]">{item.description}</p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 border-b border-[#DDD9D0] bg-[#F5F3EF] py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
            [ Process ]
          </span>
          <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-[#111214]">
            How we work
          </h2>
          <div className="mt-10 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
            {data.processSteps.map((step) => (
              <div
                key={step.stepNumber}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-center"
              >
                <span className="font-mono text-sm text-[#E5481E] md:col-span-2">
                  0{step.stepNumber}
                </span>
                <h3 className="font-display text-2xl font-medium text-[#111214] md:col-span-4">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#45474B] sm:text-base md:col-span-6">
                  {step.description}
                </p>
              </div>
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

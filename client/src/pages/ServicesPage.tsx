import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ConsultancyBanner } from '../components/ConsultancyBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { ArchitecturalReveal, LOUVER_EASE } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';
import type { ServiceItem } from '../types/site';

export function ServicesPage() {
  const { data } = useSiteData();
  const [category, setCategory] = useState('All');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(data.services.map((s) => s.category)))],
    [data.services],
  );

  const filtered = useMemo(
    () =>
      category === 'All'
        ? data.services
        : data.services.filter((s) => s.category === category),
    [category, data.services],
  );

  return (
    <>
      <PageHero
        eyebrow="AC, Cooling & Electrical"
        title="Our Services"
        subtitle="Complete air conditioning and electrical solutions for homes, offices and industries."
        breadcrumb="Services"
        bgImage="/images/hvac/ductable-ceiling.jpg"
      />

      <section className="border-b border-[#E5E5E0] bg-white py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E5E0] pb-4">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Service categories">
              {categories.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                      active
                        ? 'text-white'
                        : 'bg-[#F2F1EC] text-[#52555E] hover:text-[#181A1F]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="service-pill"
                        className="absolute inset-0 -z-0 rounded-full bg-[#181A1F]"
                        transition={{ duration: 0.25, ease: LOUVER_EASE }}
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-sm text-[#6B6F79]">{filtered.length} services</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service, idx) => (
              <ArchitecturalReveal
                key={service.slug}
                delay={idx * 0.04}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] transition hover:border-[#1E4D6B]/40 hover:bg-white hover:shadow-md"
              >
                {service.imageUrl ? (
                  <div className="aspect-[16/10] overflow-hidden bg-[#181A1F]">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[16/10] flex-col items-center justify-center bg-[#1E4D6B] p-6 text-white">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                      <DynamicIcon name={service.iconName} className="h-7 w-7" />
                    </span>
                    <span className="mt-3 text-sm font-medium text-white/90">{service.category}</span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold text-[#1E4D6B]">{service.category}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#181A1F]">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#52555E]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#E5E5E0] pt-4 text-sm font-semibold">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="text-[#52555E] underline underline-offset-2 transition hover:text-[#181A1F]"
                    >
                      Learn more
                    </button>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.inquiryOption)}`}
                      className="inline-flex items-center gap-1 text-[#E5481E] hover:text-[#C83C16]"
                    >
                      <span>Get a Quote</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-18">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E5E0] bg-white p-7">
            <h2 className="font-display text-2xl font-bold text-[#181A1F]">
              What We Handle For You
            </h2>
            <ul className="mt-5 space-y-3">
              {data.footerServices.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#52555E]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D6B]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#181A1F] p-7 text-white">
            <h2 className="font-display text-2xl font-bold">Annual Maintenance (AMC &amp; CAMC)</h2>
            <p className="mt-2 text-sm text-white/75">
              Preventive servicing, gas refilling and fast breakdown repairs.
            </p>
            <div className="mt-5 space-y-2.5">
              {data.amcPlans.map((plan) => (
                <Link
                  key={plan}
                  to="/contact?service=AMC+%2F+maintenance"
                  className="flex items-center justify-between rounded-xl border border-white/12 bg-white/6 px-4 py-3 text-sm font-medium transition hover:border-[#E5481E] hover:bg-white/12"
                >
                  <span>{plan}</span>
                  <ArrowRight className="h-4 w-4 text-[#E5481E]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ConsultancyBanner />

      <section id="faq" className="scroll-mt-24 bg-white py-18">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-sm font-semibold text-[#1E4D6B]">FAQ</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F]">
              Common questions
            </h2>
          </div>
          <div className="mt-8">
            <FaqAccordion items={data.faqs} />
          </div>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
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
        eyebrow="Complete AC & HVAC"
        title="Our Services"
        subtitle="Complete air conditioning and electrical solutions for homes, offices and industries."
        breadcrumb="Services"
        bgImage="/images/hvac/ductable-ceiling.jpg"
      />

      <section className="border-b border-[#DDD9D0] bg-white py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#DDD9D0] pb-5">
            <div className="flex flex-wrap gap-6" role="tablist" aria-label="Service categories">
              {categories.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setCategory(cat)}
                    className={`relative pb-3 text-sm font-medium transition ${
                      active ? 'text-[#111214]' : 'text-[#717378] hover:text-[#111214]'
                    }`}
                  >
                    {cat}
                    {active && (
                      <motion.span
                        layoutId="service-cat-underline"
                        className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#E5481E]"
                        transition={{ duration: 0.3, ease: LOUVER_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <span className="font-mono text-[11px] text-[#717378]">
              Showing {filtered.length} systems
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-[#DDD9D0] md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service, idx) => (
              <ArchitecturalReveal
                key={service.slug}
                delay={idx * 0.04}
                className="group flex flex-col border-r border-b border-[#DDD9D0] bg-white transition hover:bg-[#F5F3EF]"
              >
                {service.imageUrl ? (
                  <div className="aspect-[16/10] overflow-hidden border-b border-[#DDD9D0] bg-[#111214]">
                    <img
                      src={service.imageUrl}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="surface-hairline-dark flex aspect-[16/10] items-end justify-between border-b border-[#DDD9D0] bg-[#111214] p-6 text-[#F5F3EF]">
                    <span className="font-display text-6xl font-medium tracking-[-0.06em] text-[#F5F3EF]/20">
                      0{idx + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center border border-[#F5F3EF]/25 text-[#E5481E]">
                      <DynamicIcon name={service.iconName} className="h-5 w-5" />
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#717378] uppercase">
                    <span>{service.category}</span>
                    <span>0{idx + 1}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-medium text-[#111214]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#45474B]">
                    {service.shortDescription}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-[#DDD9D0] pt-4 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="text-[#595B60] underline underline-offset-4 transition hover:text-[#111214]"
                    >
                      Specifications
                    </button>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.inquiryOption)}`}
                      className="inline-flex items-center gap-1 text-[#111214] transition hover:text-[#E5481E]"
                    >
                      <span>Get a quote</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & AMC Ledger */}
      <section className="border-b border-[#DDD9D0] bg-[#F5F3EF] py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
              [ Capabilities ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#111214]">
              HVAC &amp; Electrical Scope
            </h2>
            <ul className="mt-6 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
              {data.footerServices.map((item, i) => (
                <li key={item} className="flex items-baseline gap-4 py-3.5 text-sm text-[#111214]">
                  <span className="font-mono text-[10.5px] text-[#717378]">0{i + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
              [ Contracts ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#111214]">
              AMC &amp; CAMC
            </h2>
            <div className="mt-6 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
              {data.amcPlans.map((plan) => (
                <Link
                  key={plan}
                  to="/contact?service=AMC+%2F+maintenance"
                  className="group flex items-center justify-between py-4 text-sm font-medium text-[#111214] transition hover:text-[#E5481E]"
                >
                  <span>{plan}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#717378] transition group-hover:text-[#E5481E]" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 bg-white py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
            [ FAQ ]
          </span>
          <h2 className="mt-2 font-display text-3xl font-medium text-[#111214] sm:text-4xl">
            Common questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={data.faqs} />
          </div>
        </div>
      </section>

      <ServiceDetailModal service={selectedService} onClose={() => setSelectedService(null)} />
    </>
  );
}

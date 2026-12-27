import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroSlider } from '../components/HeroSlider';
import {
  ArchitecturalReveal,
  CurtainFrame,
  HairlineRule,
  LOUVER_EASE,
  MaskLine,
  MonumentalCounter,
  SlideLabel,
} from '../components/MotionPrimitives';
import { QuoteForm } from '../components/QuoteForm';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';
import type { ServiceItem } from '../types/site';

export function HomePage() {
  const { data } = useSiteData();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [modalService, setModalService] = useState<ServiceItem | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ['start 80%', 'end 45%'],
  });
  const processBeam = useTransform(processProgress, [0, 1], ['0%', '100%']);

  const activeService = data.services[activeServiceIdx] ?? data.services[0];
  const currentReview = data.testimonials[activeTestimonial] ?? data.testimonials[0];

  const tickerItems = [
    ...data.services.map((s) => s.title),
    ...data.amcPlans.slice(0, 3),
  ];

  return (
    <>
      <HeroSlider />

      {/* Band 1: Infinite Architectural Ticker */}
      <div className="marquee-wrapper overflow-hidden border-b border-[#DDD9D0] bg-[#111214] py-3.5 text-[#F5F3EF]">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {tickerItems.map((label, i) => (
                <span
                  key={`${dup}-${i}-${label}`}
                  className="inline-flex items-center gap-6 pr-6 font-mono text-[11px] tracking-[0.18em] uppercase"
                >
                  <span className="h-1.5 w-1.5 bg-[#E5481E]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Band 2: Interactive Numbered Systems Index + Live Curtain Preview Stage */}
      <section className="border-b border-[#DDD9D0] bg-[#F5F3EF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#DDD9D0] pb-8 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
                [ Systems Index &middot; 01&mdash;09 ]
              </span>
              <h2 className="mt-3 font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[#111214] sm:text-5xl">
                <MaskLine>One partner for every</MaskLine>
                <MaskLine delay={0.08}>
                  <em className="font-serif text-[1.08em] font-normal italic">cooling need</em>
                </MaskLine>
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 border-b border-[#111214] pb-1 text-sm font-medium text-[#111214] transition hover:border-[#E5481E] hover:text-[#E5481E]"
            >
              <span>Full service catalogue</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Ledger List */}
            <div className="divide-y divide-[#DDD9D0] border-b border-[#DDD9D0] lg:col-span-7">
              {data.services.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    className={`group transition-colors duration-200 ${
                      isActive ? 'bg-white/70' : 'hover:bg-white/40'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveServiceIdx(idx)}
                      className="flex w-full items-center justify-between gap-4 px-3 py-5 text-left sm:px-5"
                    >
                      <div className="flex items-baseline gap-5 sm:gap-8">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isActive ? 'text-[#E5481E]' : 'text-[#717378]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div>
                          <h3
                            className={`font-display text-xl font-medium tracking-[-0.025em] transition-transform duration-300 sm:text-2xl ${
                              isActive
                                ? 'translate-x-1 text-[#111214]'
                                : 'text-[#111214]/75 group-hover:translate-x-1 group-hover:text-[#111214]'
                            }`}
                          >
                            {service.title}
                          </h3>
                          {isActive && (
                            <motion.p
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.25 }}
                              className="mt-2 max-w-lg text-sm leading-relaxed text-[#45474B]"
                            >
                              {service.shortDescription}
                            </motion.p>
                          )}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-3">
                        <span className="hidden font-mono text-[10px] tracking-[0.1em] text-[#717378] uppercase sm:inline">
                          {service.category.split(' ')[0]}
                        </span>
                        <ArrowUpRight
                          className={`h-4 w-4 transition-all duration-300 ${
                            isActive
                              ? 'translate-x-0.5 -translate-y-0.5 text-[#E5481E]'
                              : 'text-[#8A8780]'
                          }`}
                        />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Right Sticky Preview Stage */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 border border-[#DDD9D0] bg-white">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#111214]">
                  <AnimatePresence mode="wait">
                    {activeService && activeService.imageUrl ? (
                      <motion.img
                        key={activeService.slug}
                        src={activeService.imageUrl}
                        alt={activeService.title}
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.08 }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.55, ease: LOUVER_EASE }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <motion.div
                        key={activeService?.slug}
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0.3 }}
                        transition={{ duration: 0.5, ease: LOUVER_EASE }}
                        className="surface-hairline-dark relative flex h-full w-full flex-col justify-between bg-[#111214] p-7 text-[#F5F3EF]"
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-[#F5F3EF]/55 uppercase">
                          <span>Technical Spec</span>
                          <span>0{activeServiceIdx + 1}</span>
                        </div>
                        <div className="flex items-end justify-between">
                          <span className="font-display text-7xl font-medium tracking-[-0.06em] text-[#F5F3EF]/18">
                            0{activeServiceIdx + 1}
                          </span>
                          <span className="flex h-16 w-16 items-center justify-center border border-[#F5F3EF]/25 text-[#E5481E]">
                            {activeService && (
                              <DynamicIcon name={activeService.iconName} className="h-7 w-7" />
                            )}
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {activeService && (
                  <div className="p-6">
                    <div className="flex items-center justify-between font-mono text-[10.5px] tracking-[0.12em] text-[#717378] uppercase">
                      <span>{activeService.category}</span>
                      <span>0{activeServiceIdx + 1} / 0{data.services.length}</span>
                    </div>
                    <h4 className="mt-2 font-display text-2xl font-medium text-[#111214]">
                      {activeService.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#45474B]">
                      {activeService.shortDescription}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(activeService.inquiryOption)}`}
                        className="group inline-flex flex-1 items-center justify-center gap-2 bg-[#111214] px-5 py-3 text-xs font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
                      >
                        <SlideLabel>
                          <span>Request Quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </SlideLabel>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setModalService(activeService)}
                        className="border border-[#DDD9D0] px-5 py-3 text-xs font-medium text-[#111214] transition hover:border-[#111214]"
                      >
                        Specs
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Band 3: Stark Editorial About Manifesto (Open Typography, Zero Cards) */}
      <section className="border-b border-[#DDD9D0] bg-white py-22 lg:py-30">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-3">
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
                [ About Klyvanta ]
              </span>
              <p className="mt-3 font-mono text-[11px] text-[#717378]">
                {data.company.registrationNote}
              </p>
            </div>
            <div className="lg:col-span-9">
              <h2 className="font-display text-[clamp(2rem,3.8vw,3.6rem)] font-medium leading-[1.08] tracking-[-0.035em] text-[#111214]">
                {data.company.aboutHeading}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 text-[15px] leading-[1.72] text-[#45474B] md:grid-cols-2">
                <p>{data.company.aboutParagraph1}</p>
                <p>{data.company.aboutParagraph2}</p>
              </div>
              <p className="mt-8 font-serif text-2xl italic text-[#E5481E] sm:text-3xl">
                {data.company.motto}
              </p>
            </div>
          </div>

          <HairlineRule className="my-16" />

          {/* 3 Open Hairline-Separated Columns */}
          <div className="grid grid-cols-1 divide-y divide-[#DDD9D0] md:grid-cols-3 md:divide-x md:divide-y-0">
            {data.pillars.map((pillar, idx) => (
              <ArchitecturalReveal
                key={pillar.slug}
                delay={idx * 0.08}
                className="py-8 md:px-8 md:py-2 md:first:pl-0 md:last:pr-0"
              >
                <span className="font-mono text-[11px] text-[#E5481E]">0{idx + 1}</span>
                <h3 className="mt-3 font-display text-2xl font-medium tracking-[-0.02em] text-[#111214]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#45474B] sm:text-[15px]">
                  {pillar.description}
                </p>
              </ArchitecturalReveal>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-6 border-t border-[#DDD9D0] pt-8">
            <Link
              to="/about"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#111214] transition hover:text-[#E5481E]"
            >
              <span>More about us</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/about#team"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#595B60] transition hover:text-[#111214]"
            >
              <span>Meet our directors</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Band 4: Full-Bleed Architectural Parallax Frame + Monumental Obsidian Stats Ledger */}
      <section className="bg-[#111214] text-[#F5F3EF]">
        <div className="mx-auto max-w-[1440px] px-5 pt-16 sm:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <CurtainFrame
                src="/images/hvac/chiller-plant.jpg"
                alt="Commercial chiller plant engineering"
                parallax
                className="aspect-[16/9]"
              />
            </div>
            <div className="flex flex-col justify-between lg:col-span-4">
              <CurtainFrame
                src="/images/hvac/ductable-ceiling.jpg"
                alt="Concealed ductable and cassette AC installation"
                parallax
                className="aspect-[16/10]"
              />
              <div className="mt-6 border-t border-[#F5F3EF]/18 pt-5">
                <p className="font-serif text-2xl italic leading-snug text-[#F5F3EF]/90">
                  Right-sized systems, certified technicians, transparent pricing and quick response.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-14 max-w-[1440px] border-t border-[#F5F3EF]/16">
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

      {/* Band 5: Scroll-Linked Horizontal Process Rail */}
      <section ref={processRef} className="border-b border-[#DDD9D0] bg-[#F5F3EF] py-22 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
                [ Execution Process ]
              </span>
              <h2 className="mt-2 font-display text-4xl font-medium tracking-[-0.035em] text-[#111214] sm:text-5xl">
                How we work
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#45474B]">
              A simple, transparent process from first call to long-term support.
            </p>
          </div>

          {/* Scroll-driven horizontal vermilion thermal progress rail */}
          <div className="relative mt-14 h-[2px] w-full bg-[#DDD9D0]">
            <motion.div
              style={{ width: processBeam }}
              className="h-full bg-[#E5481E]"
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {data.processSteps.map((step, idx) => (
              <ArchitecturalReveal key={step.stepNumber} delay={idx * 0.08} className="flex flex-col">
                <span className="font-mono text-xs text-[#E5481E]">0{step.stepNumber}</span>
                <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-[#111214]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#45474B]">
                  {step.description}
                </p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 6: Split AMC & CAMC Contract Ledger + Spaces Served */}
      <section className="border-b border-[#DDD9D0] bg-white py-22 lg:py-26">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
              [ Maintenance ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-[#111214] sm:text-4xl">
              AMC &amp; CAMC Plans
            </h2>
            <div className="mt-8 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
              {data.amcPlans.map((plan) => (
                <Link
                  key={plan}
                  to="/contact?service=AMC+%2F+maintenance"
                  className="group flex items-center justify-between py-4 text-sm font-medium text-[#111214] transition hover:text-[#E5481E]"
                >
                  <span>{plan}</span>
                  <ArrowUpRight className="h-4 w-4 text-[#717378] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E5481E]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#1E4D6B] uppercase">
              [ Applications ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-[#111214] sm:text-4xl">
              Spaces we cool and power
            </h2>
            <div className="mt-8 grid grid-cols-1 border-t border-l border-[#DDD9D0] sm:grid-cols-2">
              {data.spacesServed.map((space, idx) => (
                <div
                  key={space.slug}
                  className="group flex items-center justify-between border-r border-b border-[#DDD9D0] p-6 transition hover:bg-[#F5F3EF]"
                >
                  <div className="flex items-center gap-4">
                    <DynamicIcon
                      name={space.iconName}
                      className="h-4.5 w-4.5 text-[#595B60] transition group-hover:text-[#E5481E]"
                    />
                    <span className="font-display text-base font-medium text-[#111214]">
                      {space.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] text-[#8A8780]">0{idx + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Band 7: Editorial Pull-Quote Testimonial Spotlight */}
      <section className="border-b border-[#DDD9D0] bg-[#DCE8F0]/45 py-22 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C5D5E0] pb-6">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#1E4D6B] uppercase">
              [ Client Voices ]
            </span>
            <div className="flex items-center gap-2">
              {data.testimonials.map((t, idx) => {
                const active = idx === activeTestimonial;
                return (
                  <button
                    key={t.slug}
                    type="button"
                    onClick={() => setActiveTestimonial(idx)}
                    className={`relative px-3 py-1.5 font-mono text-[11px] uppercase transition ${
                      active ? 'text-[#111214]' : 'text-[#595B60] hover:text-[#111214]'
                    }`}
                  >
                    0{idx + 1}
                    {active && (
                      <motion.span
                        layoutId="review-tab-line"
                        className="absolute inset-x-3 bottom-0 h-[2px] bg-[#E5481E]"
                        transition={{ duration: 0.3, ease: LOUVER_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid min-h-[240px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.slug}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.42, ease: LOUVER_EASE }}
                className="lg:col-span-9"
              >
                <blockquote className="font-serif text-[clamp(2rem,4vw,3.5rem)] leading-[1.12] italic text-[#111214]">
                  &ldquo;{currentReview.quote}&rdquo;
                </blockquote>
              </motion.div>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${currentReview.slug}`}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.4, ease: LOUVER_EASE }}
                className="flex items-center gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:text-right"
              >
                <img
                  src={currentReview.avatarUrl}
                  alt={currentReview.clientName}
                  className="h-20 w-20 object-cover grayscale transition duration-500 hover:grayscale-0"
                />
                <div>
                  <div className="font-display text-lg font-medium text-[#111214]">
                    {currentReview.clientName}
                  </div>
                  <div className="font-mono text-[11px] text-[#595B60] uppercase">
                    {currentReview.location}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Band 8: FAQ Ledger + Architectural Specification Quote Form */}
      <section className="bg-[#F5F3EF] py-22 lg:py-28">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#595B60] uppercase">
              [ Common Questions ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-[-0.03em] text-[#111214] sm:text-4xl">
              Answers before we visit
            </h2>
            <div className="mt-8">
              <FaqAccordion items={data.faqs} />
            </div>

            <div className="mt-10 space-y-3 border-t border-[#DDD9D0] pt-6 text-sm text-[#45474B]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <span>{data.company.address}</span>
              </p>
              <p className="flex items-center gap-2.5 font-mono text-xs text-[#111214]">
                <Phone className="h-4 w-4 shrink-0 text-[#1E4D6B]" />
                <a href={data.company.phones[0]?.telHref}>
                  {data.company.phones[0]?.displayNumber}
                </a>
              </p>
              <p className="flex items-center gap-2.5 text-xs">
                <Mail className="h-4 w-4 shrink-0 text-[#1E4D6B]" />
                <a href={`mailto:${data.company.email}`} className="break-all underline underline-offset-4">
                  {data.company.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm sourcePage="home" compact />
          </div>
        </div>
      </section>

      <ServiceDetailModal service={modalService} onClose={() => setModalService(null)} />
    </>
  );
}

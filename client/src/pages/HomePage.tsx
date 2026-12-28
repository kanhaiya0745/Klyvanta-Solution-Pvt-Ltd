import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Mail,
  MapPin,
  Phone,
  Wrench,
  Zap,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ConsultancyBanner } from '../components/ConsultancyBanner';
import { FaqAccordion } from '../components/FaqAccordion';
import { HeroSlider } from '../components/HeroSlider';
import {
  ArchitecturalReveal,
  CurtainFrame,
  LOUVER_EASE,
  MonumentalCounter,
  SlideLabel,
} from '../components/MotionPrimitives';
import { QuoteForm } from '../components/QuoteForm';
import { ServiceDetailModal } from '../components/ServiceDetailModal';
import { useSiteData } from '../context/SiteDataContext';
import { DynamicIcon } from '../lib/iconMap';
import type { ServiceItem } from '../types/site';

const QUICK_DELIVERABLES = [
  {
    icon: ClipboardCheck,
    title: 'Free Site Survey & Quote',
    desc: 'We check your space and recommend the right AC size and cost.',
  },
  {
    icon: CheckCircle2,
    title: 'Supply & Installation',
    desc: 'From split ACs to VRF and chiller plants, installed neatly.',
  },
  {
    icon: Zap,
    title: 'Electrical Work Included',
    desc: 'Wiring, panels and AC power load handled by the same team.',
  },
  {
    icon: Wrench,
    title: 'AMC & Repair Support',
    desc: 'Regular servicing, gas refilling and fast breakdown repairs.',
  },
];

export function HomePage() {
  const { data } = useSiteData();
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);
  const [modalService, setModalService] = useState<ServiceItem | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const serviceItemRefs = useRef<Array<HTMLDivElement | null>>([]);
  const scrollTimerRef = useRef<number | null>(null);

  const handleSelectService = (idx: number) => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 1024;
    if (isMobile) {
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      if (mobileOpenIdx === idx) {
        setMobileOpenIdx(null);
        return;
      }
      setMobileOpenIdx(idx);
      setActiveServiceIdx(idx);
      scrollTimerRef.current = window.setTimeout(() => {
        const el = serviceItemRefs.current[idx];
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 260);
      return;
    }
    setActiveServiceIdx(idx);
    setMobileOpenIdx(idx);
  };

  const processRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: processProgress } = useScroll({
    target: processRef,
    offset: ['start 80%', 'end 45%'],
  });
  const processBeam = useTransform(processProgress, [0, 1], ['0%', '100%']);

  const activeService = data.services[activeServiceIdx] ?? data.services[0];
  const currentReview = data.testimonials[activeTestimonial] ?? data.testimonials[0];

  const tickerItems = [...data.services.map((s) => s.title), ...data.amcPlans.slice(0, 3)];

  return (
    <>
      <HeroSlider />

      {/* Clear 4-Step "What We Deliver" Summary Strip */}
      <section className="border-b border-[#E5E5E0] bg-white py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_DELIVERABLES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-base font-semibold text-[#181A1F]">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-snug text-[#52555E]">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Smooth Capability Bar */}
      <div className="marquee-wrapper overflow-hidden bg-[#181A1F] py-3 text-white/90">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {tickerItems.map((label, i) => (
                <span
                  key={`${dup}-${i}-${label}`}
                  className="inline-flex items-center gap-5 pr-5 text-xs font-medium tracking-wide"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5481E]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Services Showcase */}
      <section className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-16 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-sm font-semibold text-[#E5481E]">Our Services</span>
              <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-[#181A1F] sm:text-4xl">
                One partner for every cooling need
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#52555E]">
                Select any service below to see how we can help your home, office or factory.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#181A1F] underline underline-offset-4 transition hover:text-[#E5481E]"
            >
              <span>View all services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Clear Service List (inline accordion preview on mobile/tablet) */}
            <div className="space-y-2 lg:col-span-7">
              {data.services.map((service, idx) => {
                const isDesktopActive = idx === activeServiceIdx;
                const isMobileOpen = idx === mobileOpenIdx;
                return (
                  <div
                    key={service.slug}
                    ref={(el) => {
                      serviceItemRefs.current[idx] = el;
                    }}
                    className={`scroll-mt-24 overflow-hidden rounded-xl border transition ${
                      isMobileOpen
                        ? 'border-[#1E4D6B]/35 bg-white shadow-sm'
                        : 'border-transparent bg-transparent hover:bg-white/70'
                    } ${
                      isDesktopActive
                        ? 'lg:border-[#1E4D6B]/35 lg:bg-white lg:shadow-sm'
                        : 'lg:border-transparent lg:bg-transparent lg:hover:bg-white/70'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isMobileOpen}
                      onMouseEnter={() => {
                        if (window.innerWidth >= 1024) setActiveServiceIdx(idx);
                      }}
                      onClick={() => handleSelectService(idx)}
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left"
                    >
                      <div className="flex items-start gap-3.5">
                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg transition ${
                            isMobileOpen
                              ? 'bg-[#E5481E] text-white'
                              : 'bg-[#EBF2F7] text-[#1E4D6B]'
                          } ${
                            isDesktopActive
                              ? 'lg:bg-[#E5481E] lg:text-white'
                              : 'lg:bg-[#EBF2F7] lg:text-[#1E4D6B]'
                          }`}
                        >
                          <DynamicIcon name={service.iconName} className="h-4.5 w-4.5" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-semibold text-[#181A1F]">
                            {service.title}
                          </h3>
                          <p className="mt-1 text-sm text-[#52555E]">{service.shortDescription}</p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`mt-2 h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isMobileOpen ? '-rotate-90 text-[#E5481E]' : 'text-[#9A9EA7]'
                        } ${
                          isDesktopActive
                            ? 'lg:rotate-0 lg:translate-x-1 lg:text-[#E5481E]'
                            : 'lg:rotate-0 lg:translate-x-0 lg:text-[#9A9EA7]'
                        }`}
                      />
                    </button>

                    {/* Mobile / Tablet Inline Preview (shows right inside the tapped service) */}
                    <AnimatePresence initial={false}>
                      {isMobileOpen && (
                        <motion.div
                          key={`${service.slug}-mobile-preview`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.24, ease: LOUVER_EASE }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="border-t border-[#E5E5E0] bg-white">
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#181A1F]">
                              {service.imageUrl ? (
                                <img
                                  src={service.imageUrl}
                                  alt={service.title}
                                  className="h-full w-full object-cover"
                                />
                              ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center bg-[#1E4D6B] p-6 text-center text-white">
                                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15">
                                    <DynamicIcon name={service.iconName} className="h-6 w-6" />
                                  </span>
                                  <span className="mt-3 text-sm font-medium text-white/90">
                                    {service.category}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="p-4 sm:p-5">
                              <span className="inline-block rounded-full bg-[#EBF2F7] px-3 py-1 text-xs font-semibold text-[#1E4D6B]">
                                {service.category}
                              </span>
                              <div className="mt-4 flex flex-wrap gap-2.5">
                                <Link
                                  to={`/contact?service=${encodeURIComponent(service.inquiryOption)}`}
                                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
                                >
                                  <span>Get a Quote</span>
                                  <ArrowRight className="h-4 w-4" />
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => setModalService(service)}
                                  className="rounded-xl border border-[#D8D8D2] px-4 py-2.5 text-sm font-semibold text-[#181A1F] transition hover:bg-[#F2F1EC]"
                                >
                                  Learn more
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Right Clean Preview Card (desktop only) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="sticky top-26 overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_10px_30px_rgba(24,26,31,0.06)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#181A1F]">
                  <AnimatePresence mode="wait">
                    {activeService && activeService.imageUrl ? (
                      <motion.img
                        key={activeService.slug}
                        src={activeService.imageUrl}
                        alt={activeService.title}
                        initial={{ clipPath: 'inset(100% 0% 0% 0%)', scale: 1.05 }}
                        animate={{ clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                        exit={{ opacity: 0.4 }}
                        transition={{ duration: 0.45, ease: LOUVER_EASE }}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <motion.div
                        key={activeService?.slug}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex h-full w-full flex-col items-center justify-center bg-[#1E4D6B] p-8 text-center text-white"
                      >
                        <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
                          {activeService && (
                            <DynamicIcon name={activeService.iconName} className="h-8 w-8" />
                          )}
                        </span>
                        <h4 className="mt-4 font-display text-2xl font-bold">
                          {activeService?.title}
                        </h4>
                        <p className="mt-2 max-w-xs text-sm text-white/80">
                          {activeService?.category}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {activeService && (
                  <div className="p-6">
                    <span className="inline-block rounded-full bg-[#EBF2F7] px-3 py-1 text-xs font-semibold text-[#1E4D6B]">
                      {activeService.category}
                    </span>
                    <h4 className="mt-3 font-display text-2xl font-bold text-[#181A1F]">
                      {activeService.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#52555E]">
                      {activeService.shortDescription}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(activeService.inquiryOption)}`}
                        className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
                      >
                        <SlideLabel>
                          <span>Get a Quote</span>
                          <ArrowRight className="h-4 w-4" />
                        </SlideLabel>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setModalService(activeService)}
                        className="rounded-xl border border-[#D8D8D2] px-5 py-3 text-sm font-semibold text-[#181A1F] transition hover:bg-[#F2F1EC]"
                      >
                        Learn more
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us & Our Values */}
      <section className="border-b border-[#E5E5E0] bg-white py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="text-sm font-semibold text-[#1E4D6B]">About Us</span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#181A1F] sm:text-4xl">
                {data.company.aboutHeading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52555E]">
                {data.company.aboutParagraph1}
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#52555E]">
                {data.company.aboutParagraph2}
              </p>
              <p className="mt-5 font-display text-lg font-semibold italic text-[#E5481E]">
                {data.company.motto}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181A1F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E5481E]"
                >
                  More about us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about#team"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#D8D8D2] px-6 py-3 text-sm font-semibold text-[#181A1F] transition hover:border-[#181A1F]"
                >
                  Meet our directors
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-6">
              {data.pillars.map((pillar, idx) => (
                <ArchitecturalReveal
                  key={pillar.slug}
                  delay={idx * 0.08}
                  className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-6"
                >
                  <h3 className="font-display text-xl font-bold text-[#181A1F]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52555E] sm:text-base">
                    {pillar.description}
                  </p>
                </ArchitecturalReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Numbers & Real Project Photos */}
      <section className="bg-[#181A1F] text-white">
        <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <CurtainFrame
              src="/images/hvac/chiller-plant.jpg"
              alt="Industrial chiller plant room installation"
              parallax
              className="aspect-[16/9]"
            />
            <CurtainFrame
              src="/images/hvac/ductable-ceiling.jpg"
              alt="Concealed ductable and cassette AC ceiling finish"
              parallax
              className="aspect-[16/9]"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-white/12 px-4 sm:px-6">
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

      {/* Simple 4-Step Process */}
      <section ref={processRef} className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#E5481E]">How It Works</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
              From your first call to long-term support
            </h2>
            <p className="mt-2 text-base text-[#52555E]">
              A simple, transparent process with no surprises.
            </p>
          </div>

          <div className="relative mt-10 h-1 w-full overflow-hidden rounded-full bg-[#E5E5E0]">
            <motion.div style={{ width: processBeam }} className="h-full bg-[#E5481E]" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.processSteps.map((step, idx) => (
              <ArchitecturalReveal
                key={step.stepNumber}
                delay={idx * 0.08}
                className="rounded-2xl border border-[#E5E5E0] bg-white p-6"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EBF2F7] text-sm font-bold text-[#1E4D6B]">
                  {step.stepNumber}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-[#181A1F]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52555E]">{step.description}</p>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Maintenance (AMC) & Where We Work */}
      <section className="border-b border-[#E5E5E0] bg-white py-18 lg:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-sm font-semibold text-[#E5481E]">Maintenance Contracts</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F]">
              Annual Maintenance (AMC)
            </h2>
            <p className="mt-2 text-sm text-[#52555E]">
              Keep your ACs running smoothly all year with our AMC and CAMC plans.
            </p>
            <div className="mt-6 space-y-2.5">
              {data.amcPlans.map((plan) => (
                <Link
                  key={plan}
                  to="/contact?service=AMC+%2F+maintenance"
                  className="group flex items-center justify-between rounded-xl border border-[#E5E5E0] bg-[#FAFAF8] px-4 py-3.5 text-sm font-medium text-[#181A1F] transition hover:border-[#E5481E] hover:bg-white"
                >
                  <span>{plan}</span>
                  <ArrowRight className="h-4 w-4 text-[#E5481E] transition group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="text-sm font-semibold text-[#1E4D6B]">Where We Work</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F]">
              Spaces we cool and power
            </h2>
            <p className="mt-2 text-sm text-[#52555E]">
              Homes, offices, shops, hospitals, factories and more.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {data.spacesServed.map((space) => (
                <div
                  key={space.slug}
                  className="flex items-center gap-3.5 rounded-xl border border-[#E5E5E0] bg-[#FAFAF8] p-4"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EBF2F7] text-[#1E4D6B]">
                    <DynamicIcon name={space.iconName} className="h-5 w-5" />
                  </span>
                  <span className="font-display text-base font-semibold text-[#181A1F]">
                    {space.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews (Natural Full-Color Portraits) */}
      <section className="border-b border-[#E5E5E0] bg-[#EBF2F7]/65 py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-sm font-semibold text-[#1E4D6B]">Customer Reviews</span>
              <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F] sm:text-4xl">
                What our customers say
              </h2>
            </div>
            <div className="flex gap-2">
              {data.testimonials.map((t, idx) => (
                <button
                  key={t.slug}
                  type="button"
                  onClick={() => setActiveTestimonial(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                    idx === activeTestimonial
                      ? 'bg-[#181A1F] text-white'
                      : 'bg-white text-[#52555E] hover:text-[#181A1F]'
                  }`}
                >
                  {t.clientName.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-[#D4DFE8] bg-white p-7 shadow-sm sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReview.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: LOUVER_EASE }}
                className="flex flex-col items-start gap-6 sm:flex-row sm:items-center"
              >
                <img
                  src={currentReview.avatarUrl}
                  alt={currentReview.clientName}
                  className="h-20 w-20 shrink-0 rounded-full object-cover ring-4 ring-[#EBF2F7]"
                />
                <div>
                  <p className="font-display text-xl leading-relaxed font-medium text-[#181A1F] sm:text-2xl">
                    &ldquo;{currentReview.quote}&rdquo;
                  </p>
                  <div className="mt-4">
                    <div className="font-semibold text-[#181A1F]">{currentReview.clientName}</div>
                    <div className="text-sm text-[#52555E]">{currentReview.location}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <ConsultancyBanner />

      {/* Frequently Asked Questions & Quote Form */}
      <section className="bg-[#FAFAF8] py-18 lg:py-22">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-sm font-semibold text-[#1E4D6B]">FAQ</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F]">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-[#52555E]">
              Quick answers about sizing, AMC plans, electrical work and project timelines.
            </p>
            <div className="mt-6">
              <FaqAccordion items={data.faqs} />
            </div>

            <div className="mt-8 space-y-3 rounded-2xl border border-[#E5E5E0] bg-white p-5 text-sm text-[#52555E]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <span>{data.company.address}</span>
              </p>
              <p className="flex items-center gap-2.5 font-semibold text-[#181A1F]">
                <Phone className="h-4 w-4 shrink-0 text-[#1E4D6B]" />
                <a href={data.company.phones[0]?.telHref}>
                  {data.company.phones[0]?.displayNumber}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#1E4D6B]" />
                <a href={`mailto:${data.company.email}`} className="break-all underline underline-offset-2">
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

import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Menu, Phone, Scale, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { KlyvantaLogo } from './KlyvantaLogo';
import { LOUVER_EASE, ScrollProgressBar, SlideLabel } from './MotionPrimitives';

const CONSULTANCY_URL = 'https://klyvantaconsultancy.com/';

type NavEntry =
  | { kind: 'route'; to: string; label: string }
  | { kind: 'consultancy'; href: string; label: string };

const NAV_ITEMS: NavEntry[] = [
  { kind: 'route', to: '/', label: 'Home' },
  { kind: 'route', to: '/about', label: 'About Us' },
  { kind: 'route', to: '/services', label: 'Services' },
  { kind: 'route', to: '/strength', label: 'Our Strength' },
  { kind: 'route', to: '/projects', label: 'Projects' },
  { kind: 'consultancy', href: CONSULTANCY_URL, label: 'Tax & Legal Consultancy' },
  { kind: 'route', to: '/careers', label: 'Careers' },
  { kind: 'route', to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const { data } = useSiteData();
  const primaryPhone = data.company.phones[0];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`border-b transition-all duration-300 ${
          scrolled
            ? 'border-[#E5E5E0] bg-white/95 shadow-[0_4px_20px_rgba(24,26,31,0.05)] backdrop-blur-md'
            : 'border-[#E5E5E0] bg-[#FAFAF8]'
        }`}
      >
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link to="/" className="shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E5481E]">
            <KlyvantaLogo variant="light" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) =>
              item.kind === 'consultancy' ? (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Visit Klyvanta Consultancy for Taxation, Legal & Compliance services"
                  className="consultancy-cta-btn group mx-0.5 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0B1D35] px-2.5 py-1.5 text-[12.5px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#132F54] hover:shadow-[0_4px_16px_rgba(11,29,53,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B] xl:mx-1 xl:px-3 xl:py-1.5 xl:text-[13px]"
                >
                  <span className="relative z-10 flex h-2 w-2 shrink-0 items-center justify-center" aria-hidden="true">
                    <span className="consultancy-live-dot absolute inline-flex h-full w-full rounded-full bg-[#DFC06E]" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#F5D77F]" />
                  </span>
                  <Scale className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#DFC06E]" aria-hidden="true" />
                  <span className="relative z-10">{item.label}</span>
                  <ArrowUpRight
                    className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#DFC06E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap rounded-lg px-1.5 py-2 text-[13px] font-medium transition-colors xl:px-2 ${
                      isActive
                        ? 'text-[#181A1F]'
                        : 'text-[#52555E] hover:bg-[#F2F1EC] hover:text-[#181A1F]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-line"
                          className="absolute right-1.5 bottom-0.5 left-1.5 h-[2px] rounded-full bg-[#E5481E] xl:right-2 xl:left-2"
                          transition={{ duration: 0.3, ease: LOUVER_EASE }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ),
            )}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            {primaryPhone && (
              <a
                href={primaryPhone.telHref}
                className="hidden items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-[#181A1F] transition hover:text-[#E5481E] xl:inline-flex"
              >
                <Phone className="h-3.5 w-3.5 text-[#E5481E]" aria-hidden="true" />
                {primaryPhone.displayNumber}
              </a>
            )}
            <Link
              to="/contact"
              className="group inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#181A1F] px-3.5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#E5481E]"
            >
              <SlideLabel>
                <span>Get a Quote</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SlideLabel>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D8D8D2] bg-white text-[#181A1F] transition hover:border-[#181A1F] lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: LOUVER_EASE }}
            className="fixed inset-x-0 top-[78px] bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-white px-5 py-6 lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[#E5E5E0] border-y border-[#E5E5E0]">
              {NAV_ITEMS.map((item) =>
                item.kind === 'consultancy' ? (
                  <div key={item.href} className="py-3">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="consultancy-cta-btn flex items-center justify-between rounded-xl bg-[#0B1D35] px-4 py-3.5 font-display text-base font-bold text-white"
                    >
                      <span className="relative z-10 flex items-center gap-2.5">
                        <Scale className="h-5 w-5 text-[#DFC06E]" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <ArrowUpRight className="relative z-10 h-5 w-5 text-[#DFC06E]" aria-hidden="true" />
                    </a>
                  </div>
                ) : (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between py-4 font-display text-lg font-semibold transition ${
                        isActive ? 'text-[#E5481E]' : 'text-[#181A1F] hover:text-[#E5481E]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </NavLink>
                ),
              )}
              <NavLink
                to="/csr"
                className={({ isActive }) =>
                  `flex items-center justify-between py-4 font-display text-lg font-semibold transition ${
                    isActive ? 'text-[#E5481E]' : 'text-[#181A1F] hover:text-[#E5481E]'
                  }`
                }
              >
                <span>CSR</span>
                <ArrowRight className="h-4 w-4 opacity-50" />
              </NavLink>
            </nav>

            <div className="space-y-4 pt-6">
              <Link
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-5 py-3.5 text-sm font-semibold text-white"
              >
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <div className="space-y-1.5 text-sm text-[#52555E]">
                {primaryPhone && (
                  <a href={primaryPhone.telHref} className="block font-semibold text-[#181A1F]">
                    Call: {primaryPhone.displayNumber}
                  </a>
                )}
                <a href={`mailto:${data.company.email}`} className="block break-all">
                  {data.company.email}
                </a>
                <p>{data.company.workingHours}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

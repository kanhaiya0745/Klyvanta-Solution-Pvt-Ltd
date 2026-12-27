import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { KlyvantaLogo } from './KlyvantaLogo';
import { LOUVER_EASE, ScrollProgressBar, SlideLabel } from './MotionPrimitives';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/strength', label: 'Strength' },
  { to: '/projects', label: 'Projects' },
  { to: '/careers', label: 'Careers' },
  { to: '/contact', label: 'Contact' },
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
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? 'border-[#DDD9D0] bg-[#F5F3EF]/92 backdrop-blur-md'
            : 'border-[#DDD9D0] bg-[#F5F3EF]'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#111214]"
          >
            <KlyvantaLogo variant="light" />
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative px-3.5 py-2 text-[13px] font-medium tracking-[-0.01em] transition-colors ${
                    isActive ? 'text-[#111214]' : 'text-[#595B60] hover:text-[#111214]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="swiss-nav-rule"
                        className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#E5481E]"
                        transition={{ duration: 0.32, ease: LOUVER_EASE }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-5 lg:flex">
            {primaryPhone && (
              <a
                href={primaryPhone.telHref}
                className="font-mono text-xs text-[#595B60] transition hover:text-[#111214]"
              >
                {primaryPhone.displayNumber}
              </a>
            )}
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 bg-[#111214] px-5 py-2.5 text-[13px] font-medium text-[#F5F3EF] transition-colors hover:bg-[#E5481E]"
            >
              <SlideLabel>
                <span>Get a quote</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SlideLabel>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#DDD9D0] text-[#111214] transition hover:border-[#111214] lg:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <ScrollProgressBar />

      {/* Full-width Architectural Mobile Curtain Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.6 }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)', opacity: 0.6 }}
            transition={{ duration: 0.42, ease: LOUVER_EASE }}
            className="fixed inset-x-0 top-[76px] bottom-0 z-40 flex flex-col justify-between bg-[#111214] px-6 py-8 text-[#F5F3EF] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[#F5F3EF]/12 border-y border-[#F5F3EF]/12">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between py-4 font-display text-2xl font-medium tracking-tight transition ${
                      isActive ? 'text-[#E5481E]' : 'text-[#F5F3EF] hover:text-[#E5481E]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#F5F3EF]/40">0{idx + 1}</span>
                </NavLink>
              ))}
            </nav>

            <div className="space-y-4">
              <Link
                to="/contact"
                className="flex w-full items-center justify-between bg-[#E5481E] px-5 py-4 text-sm font-medium text-white"
              >
                <span>Get a free quote</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <div className="flex flex-col gap-1 font-mono text-xs text-[#F5F3EF]/65">
                {primaryPhone && <a href={primaryPhone.telHref}>{primaryPhone.displayNumber}</a>}
                <a href={`mailto:${data.company.email}`}>{data.company.email}</a>
                <span>{data.company.workingHours}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

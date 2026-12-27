import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { KlyvantaLogo } from './KlyvantaLogo';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/strength', label: 'Process' },
  { to: '/about#team', label: 'Directors' },
  { to: '/projects', label: 'Projects' },
  { to: '/services#faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/careers', label: 'Careers' },
];

export function Footer() {
  const { data } = useSiteData();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#DDD9D0] bg-[#111214] text-[#F5F3EF]">
      <div className="mx-auto max-w-[1440px] px-5 pt-16 pb-10 sm:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-[#F5F3EF]/14 pb-14 md:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-3">
            <Link to="/">
              <KlyvantaLogo variant="dark" />
            </Link>
            <p className="mt-5 text-[13px] leading-relaxed text-[#F5F3EF]/65">
              {data.company.footerSummary}
            </p>
            <p className="mt-4 font-serif text-lg italic text-[#F5F3EF]/85">
              {data.company.motto}
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] text-[#F5F3EF]/45 uppercase">
              Index
            </h4>
            <ul className="mt-5 space-y-2 text-[13px]">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-[#F5F3EF]/75 transition hover:text-[#E5481E]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] text-[#F5F3EF]/45 uppercase">
              Services
            </h4>
            <ul className="mt-5 space-y-2 text-xs leading-relaxed">
              {data.footerServices.map((label) => (
                <li key={label}>
                  <Link to="/services" className="text-[#F5F3EF]/70 transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: AMC & CAMC */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] text-[#F5F3EF]/45 uppercase">
              AMC &amp; CAMC
            </h4>
            <ul className="mt-5 space-y-2 text-xs leading-relaxed">
              {data.amcPlans.map((plan) => (
                <li key={plan}>
                  <Link
                    to="/contact?service=AMC+%2F+maintenance"
                    className="text-[#F5F3EF]/70 transition hover:text-[#E5481E]"
                  >
                    {plan}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-mono text-[10.5px] tracking-[0.16em] text-[#F5F3EF]/45 uppercase">
              Contact Info
            </h4>
            <div className="mt-5 space-y-4 text-[13px]">
              <p className="leading-relaxed text-[#F5F3EF]/70">{data.company.address}</p>
              <div className="flex flex-col gap-1 font-mono text-xs">
                {data.company.phones.map((phone) => (
                  <a
                    key={phone.telHref}
                    href={phone.telHref}
                    className="text-[#F5F3EF] transition hover:text-[#E5481E]"
                  >
                    {phone.displayNumber}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${data.company.email}`}
                className="block break-all text-xs text-[#F5F3EF]/75 underline underline-offset-4 transition hover:text-[#E5481E]"
              >
                {data.company.email}
              </a>
              <p className="font-mono text-[11px] text-[#F5F3EF]/50">{data.company.workingHours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Meta Row */}
        <div className="flex flex-col items-start justify-between gap-4 pt-6 font-mono text-[11px] text-[#F5F3EF]/50 sm:flex-row sm:items-center">
          <p>&copy; {year} {data.company.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <span>{data.company.registrationNote}</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-[#F5F3EF]/60 transition hover:text-[#E5481E]"
            >
              Staff Portal
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Monumental Typographic Footer Anchor */}
        <div
          aria-hidden="true"
          className="mt-8 overflow-hidden select-none border-t border-[#F5F3EF]/10 pt-4 text-center font-display text-[clamp(3.6rem,15vw,13rem)] leading-[0.82] font-bold tracking-[-0.06em] text-[#F5F3EF]/[0.06]"
        >
          KLYVANTA
        </div>
      </div>
    </footer>
  );
}

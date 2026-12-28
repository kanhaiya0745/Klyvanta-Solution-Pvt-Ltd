import { ArrowUpRight, Mail, MapPin, Phone, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import { KlyvantaLogo } from './KlyvantaLogo';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/strength', label: 'How We Work' },
  { to: '/about#team', label: 'Directors' },
  { to: '/projects', label: 'Projects' },
  { to: '/services#faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
  { to: '/careers', label: 'Careers' },
  { to: '/csr', label: 'CSR' },
];

export function Footer() {
  const { data } = useSiteData();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#E5E5E0] bg-[#181A1F] text-white/80">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Link to="/">
              <KlyvantaLogo variant="dark" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-white/70">
              {data.company.footerSummary}
            </p>
            <p className="mt-4 text-sm font-medium italic text-white/85">
              {data.company.motto}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  {item.label === 'Projects' ? (
                    <>
                      <Link
                        to={item.to}
                        className="text-white/70 transition hover:text-[#E5481E]"
                      >
                        {item.label}
                      </Link>
                      <div className="pt-2.5">
                        <a
                          href="https://klyvantaconsultancy.com/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#C9A24B]/55 bg-[#C9A24B]/15 px-2.5 py-1.5 text-xs font-semibold leading-tight text-[#F2D57E] transition hover:border-[#DFC06E] hover:bg-[#C9A24B]/25 hover:text-white"
                        >
                          <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>Tax &amp; Legal Consultancy</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      </div>
                    </>
                  ) : (
                    <Link
                      to={item.to}
                      className="text-white/70 transition hover:text-[#E5481E]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">Our Services</h4>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed">
              {data.footerServices.map((label) => (
                <li key={label}>
                  <Link to="/services" className="text-white/70 transition hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-semibold text-white">AMC &amp; Maintenance</h4>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed">
              {data.amcPlans.map((plan) => (
                <li key={plan}>
                  <Link
                    to="/contact?service=AMC+%2F+maintenance"
                    className="text-white/70 transition hover:text-[#E5481E]"
                  >
                    {plan}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-semibold text-white">Contact Us</h4>
            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <p className="leading-relaxed text-white/70">{data.company.address}</p>
              </div>
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <div className="flex flex-col gap-1">
                  {data.company.phones.map((phone) => (
                    <a
                      key={phone.telHref}
                      href={phone.telHref}
                      className="font-medium text-white transition hover:text-[#E5481E]"
                    >
                      {phone.displayNumber}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <a
                  href={`mailto:${data.company.email}`}
                  className="break-all text-white/80 underline underline-offset-2 transition hover:text-[#E5481E]"
                >
                  {data.company.email}
                </a>
              </div>
              <p className="text-xs text-white/60">{data.company.workingHours}</p>
            </div>
          </div>
        </div>

        {(data.company.cin?.trim() || data.company.gstin?.trim()) && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-white/12 py-4 text-xs text-white/70">
            <span className="font-semibold text-white/90">{data.company.legalName}</span>
            {data.company.cin?.trim() && (
              <span className="inline-flex items-center gap-1.5">
                <span className="text-white/50">CIN:</span>
                <span className="font-mono tracking-wide text-white/90 tabular-nums">
                  {data.company.cin}
                </span>
              </span>
            )}
            {data.company.gstin?.trim() && (
              <span className="inline-flex items-center gap-1.5">
                <span className="text-white/50">GSTIN:</span>
                <span className="font-mono tracking-wide text-white/90 tabular-nums">
                  {data.company.gstin}
                </span>
              </span>
            )}
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-4 pt-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>&copy; {year} {data.company.name}. All Rights Reserved.</p>
          <div className="flex items-center gap-5">
            <span>{data.company.registrationNote}</span>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-white/65 transition hover:text-[#E5481E]"
            >
              Admin Panel
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

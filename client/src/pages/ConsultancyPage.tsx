import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Clock3,
  FileText,
  Mail,
  MapPin,
  Phone,
  Scale,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ArchitecturalReveal } from '../components/MotionPrimitives';
import { PageHero } from '../components/PageHero';

const CONSULTANCY_URL = 'https://klyvantaconsultancy.com/';

const SERVICE_GROUPS = [
  {
    icon: Calculator,
    title: 'Taxation & Compliance Services',
    items: [
      'GST Registration',
      'GST Return Filing (GSTR-1, 3B, etc.)',
      'Income Tax Return (ITR) Filing',
      'TDS Registration & Return Filing',
      'Tax Planning & Advisory',
    ],
  },
  {
    icon: FileText,
    title: 'Accounting & Business Support',
    items: [
      'Accounting & Bookkeeping',
      'Ledger, Trial Balance & Financial Statements',
      'MIS & Monthly Reports',
      'Virtual CFO Support (On Demand)',
    ],
  },
  {
    icon: Scale,
    title: 'Legal Services',
    items: [
      'Legal Advisory & Consultation',
      'Cheque Bounce (Section 138 NI Act)',
      'Contract Drafting & Legal Research',
      'Corporate & Commercial Legal Support',
      'District Court, High Court & Forum Representation',
    ],
  },
];

const CONSULTANCY_LEADERS = [
  {
    name: 'Ashok Kumar',
    role: 'Founder & Director',
    credential: 'B.A. LL.B. (Taxation) and MBA in Finance',
    summary:
      'Strategic oversight of financial planning, GST, ITR, TDS, accounts and compliance.',
    photoUrl: '/images/directors/ashok-kumar-sahu.jpeg',
  },
  {
    name: 'Advocate Shivani Singh',
    role: 'Chief Legal Officer',
    credential: 'B.Sc. in Mathematics, LL.B. and LL.M. in Corporate and Finance',
    summary:
      'AIBE Enrolled Advocate (All India) supporting legal advisory, drafting, and representation across courts, tribunals, and regulatory forums.',
    photoUrl: '/images/directors/shivani-singh.jpeg',
  },
];

export function ConsultancyPage() {
  return (
    <>
      <PageHero
        eyebrow="Klyvanta Group · Tax & Legal"
        title="Tax & Legal Consultancy"
        subtitle="Complete Taxation, Accounting & Legal Solutions Under One Roof across India — provided by Klyvanta Tax & Legal Consultancy."
        breadcrumb="Tax & Legal Consultancy"
      />

      <section className="border-b border-[#E5E5E0] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <span className="text-sm font-semibold text-[#1E4D6B]">
                About Klyvanta Tax &amp; Legal Consultancy
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold leading-tight text-[#181A1F] sm:text-4xl">
                Taxation, accounting, and legal support brought together under one roof.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52555E]">
                <strong className="text-[#181A1F]">Klyvanta Consultancy</strong> (Klyvanta Tax
                &amp; Legal Consultancy) is our associate consultancy dedicated to helping businesses and
                individuals keep their contracts, GST filings, financial statements, and legal
                matters aligned across India — from new GST registrations and monthly returns to
                drafting replies to notices and court representation.
              </p>
            </div>

            <a
              href={CONSULTANCY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0B1D35] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#193A6E]"
            >
              <span>Visit klyvantaconsultancy.com</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SERVICE_GROUPS.map((group, idx) => {
              const Icon = group.icon;
              return (
                <ArchitecturalReveal
                  key={group.title}
                  delay={idx * 0.06}
                  className="rounded-2xl border border-[#E5E5E0] bg-[#FAFAF8] p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#181A1F]">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#52555E]">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4D6B]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </ArchitecturalReveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-b border-[#E5E5E0] bg-[#FAFAF8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-[#E5481E]">Leadership</span>
            <h2 className="mt-1 font-display text-3xl font-bold text-[#181A1F]">
              Led by qualified professionals
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {CONSULTANCY_LEADERS.map((leader, idx) => (
              <ArchitecturalReveal
                key={leader.name}
                delay={idx * 0.06}
                className="flex flex-col gap-5 rounded-2xl border border-[#E5E5E0] bg-white p-6 sm:flex-row sm:items-center"
              >
                <div className="h-28 w-28 shrink-0 overflow-hidden rounded-xl bg-[#F2F1EC]">
                  <img
                    src={leader.photoUrl}
                    alt={leader.name}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#E5481E]">{leader.role}</span>
                  <h3 className="mt-0.5 font-display text-xl font-bold text-[#181A1F]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#1E4D6B]">{leader.credential}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#52555E]">{leader.summary}</p>
                </div>
              </ArchitecturalReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="rounded-2xl border border-[#DCE2EA] bg-[#0B1D35] p-8 text-white sm:p-10">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl space-y-4">
                <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  Ready to visit Klyvanta Tax &amp; Legal Consultancy?
                </h2>
                <p className="text-sm leading-relaxed text-white/75 sm:text-base">
                  Continue to the official Klyvanta Consultancy website for detailed service
                  information and direct enquiries, or reach them using the details below.
                </p>
                <div className="grid grid-cols-1 gap-3 pt-1 text-sm text-white/85 sm:grid-cols-2">
                  <div className="flex items-start gap-2.5">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC06E]" aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <a href="tel:+918882527986" className="hover:text-[#DFC06E]">
                        +91 88825 27986
                      </a>
                      <a href="tel:+916826184998" className="hover:text-[#DFC06E]">
                        +91 68261 84998
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC06E]" aria-hidden="true" />
                    <a
                      href="mailto:klyvantataxlegalconsultancy@gmail.com"
                      className="break-all hover:text-[#DFC06E]"
                    >
                      klyvantataxlegalconsultancy@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Clock3 className="h-4 w-4 shrink-0 text-[#DFC06E]" aria-hidden="true" />
                    <span>Mon – Sat, 10:00 AM – 7:00 PM</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-[#DFC06E]" aria-hidden="true" />
                    <span>Serving clients across India (English &amp; Hindi)</span>
                  </div>
                </div>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
                <a
                  href={CONSULTANCY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#C9A24B] px-7 py-3.5 text-sm font-semibold text-[#0B1D35] transition hover:bg-[#DFC06E]"
                >
                  <span>Go to klyvantaconsultancy.com</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  to="/"
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/25 px-6 py-2.5 text-xs font-semibold text-white/85 transition hover:border-white hover:text-white"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Klyvanta Solution</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

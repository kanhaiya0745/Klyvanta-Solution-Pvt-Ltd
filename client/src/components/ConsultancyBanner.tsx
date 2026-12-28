import { ArrowUpRight, Calculator, FileText, Scale } from 'lucide-react';
import { ArchitecturalReveal } from './MotionPrimitives';

const CONSULTANCY_URL = 'https://klyvantaconsultancy.com/';

const CONSULTANCY_AREAS = [
  {
    icon: Calculator,
    title: 'Taxation & Compliance',
    description: 'GST registration, GSTR-1/3B return filing, Income Tax (ITR), TDS, and tax advisory.',
  },
  {
    icon: FileText,
    title: 'Accounting & Business Support',
    description: 'Bookkeeping, financial statements, monthly MIS reporting, and Virtual CFO support.',
  },
  {
    icon: Scale,
    title: 'Legal & Court Representation',
    description: 'Legal advisory, contract drafting, Section 138 NI Act, and court representation across India.',
  },
];

export function ConsultancyBanner() {
  return (
    <section className="border-y border-[#DCE2EA] bg-[#0B1D35] py-16 text-white lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/40 bg-[#C9A24B]/15 px-3.5 py-1 text-xs font-semibold text-[#DFC06E]">
              Klyvanta Group Website
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              Need Taxation, Legal or Compliance Services?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">
              Visit our associate consultancy, <strong className="text-white">Klyvanta Consultancy</strong>{' '}
              (Klyvanta Tax &amp; Legal Consultancy), for complete taxation, accounting, and legal
              solutions across India.
            </p>
          </div>

          <a
            href={CONSULTANCY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#C9A24B] px-6 py-3.5 text-sm font-semibold text-[#0B1D35] shadow-md transition hover:bg-[#DFC06E]"
          >
            <span>Visit Klyvanta Consultancy</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {CONSULTANCY_AREAS.map((area, idx) => {
            const Icon = area.icon;
            return (
              <ArchitecturalReveal
                key={area.title}
                delay={idx * 0.06}
                className="rounded-2xl border border-white/12 bg-white/6 p-6 transition hover:border-[#C9A24B]/60 hover:bg-white/10"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C9A24B]/20 text-[#DFC06E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">{area.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{area.description}</p>
              </ArchitecturalReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

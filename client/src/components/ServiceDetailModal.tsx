import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteDataContext';
import type { ServiceItem } from '../types/site';
import { LOUVER_EASE } from './MotionPrimitives';

export function ServiceDetailModal({
  service,
  onClose,
}: {
  service: ServiceItem | null;
  onClose: () => void;
}) {
  const { data } = useSiteData();

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#181A1F]/50 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: LOUVER_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white"
          >
            <div className="flex items-center justify-between border-b border-[#E5E5E0] px-6 py-4">
              <span className="rounded-full bg-[#EBF2F7] px-3 py-1 text-xs font-semibold text-[#1E4D6B]">
                {service.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2F1EC] text-[#181A1F] transition hover:bg-[#181A1F] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {service.imageUrl && (
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#181A1F]">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold text-[#181A1F] sm:text-3xl">
                {service.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#52555E]">
                {service.shortDescription}
              </p>

              <div className="mt-7 rounded-2xl bg-[#FAFAF8] p-5 border border-[#E5E5E0]">
                <h4 className="text-sm font-semibold text-[#181A1F]">How we deliver this service</h4>
                <ul className="mt-3 space-y-2.5">
                  {data.processSteps.map((step) => (
                    <li key={step.stepNumber} className="flex items-center gap-2.5 text-sm text-[#52555E]">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E5481E]" />
                      <span>
                        <strong className="text-[#181A1F]">Step {step.stepNumber}:</strong> {step.title}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.inquiryOption)}`}
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#C83C16]"
                >
                  <span>Get a Free Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={data.company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-[#D8D8D2] px-6 py-3.5 text-sm font-semibold text-[#181A1F] transition hover:bg-[#F2F1EC]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

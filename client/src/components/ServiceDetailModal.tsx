import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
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
          className="fixed inset-0 z-50 flex justify-end bg-[#111214]/55 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: LOUVER_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F5F3EF]"
          >
            <div className="flex items-center justify-between border-b border-[#DDD9D0] px-7 py-5">
              <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#E5481E] uppercase">
                {service.category}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close service specification"
                className="flex h-9 w-9 items-center justify-center border border-[#DDD9D0] text-[#111214] transition hover:bg-[#111214] hover:text-[#F5F3EF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {service.imageUrl && (
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DDD9D0] bg-[#111214]">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="flex flex-1 flex-col p-7 sm:p-9">
              <h3 className="font-display text-3xl font-medium tracking-tight text-[#111214] sm:text-4xl">
                {service.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#45474B]">
                {service.shortDescription}
              </p>

              <div className="mt-8 border-t border-[#DDD9D0] pt-6">
                <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#595B60] uppercase">
                  Delivery Process
                </div>
                <div className="mt-4 divide-y divide-[#DDD9D0]">
                  {data.processSteps.map((step) => (
                    <div key={step.stepNumber} className="flex items-baseline gap-4 py-3 text-sm">
                      <span className="font-mono text-xs text-[#E5481E]">0{step.stepNumber}</span>
                      <span className="font-medium text-[#111214]">{step.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.inquiryOption)}`}
                  onClick={onClose}
                  className="inline-flex flex-1 items-center justify-center gap-2 bg-[#111214] px-6 py-4 text-sm font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
                >
                  <span>Request Quote</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={data.company.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center border border-[#111214] px-6 py-4 text-sm font-medium text-[#111214] transition hover:bg-[#111214] hover:text-[#F5F3EF]"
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

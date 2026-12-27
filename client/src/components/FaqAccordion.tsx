import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '../types/site';
import { LOUVER_EASE } from './MotionPrimitives';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(items[0]?.slug ?? null);

  return (
    <div className="space-y-3">
      {items.map((item) => {
        const isOpen = openSlug === item.slug;
        return (
          <div
            key={item.slug}
            className={`overflow-hidden rounded-xl border bg-white transition-colors ${
              isOpen ? 'border-[#1E4D6B]/40 shadow-sm' : 'border-[#E5E5E0] hover:border-[#C9C9C2]'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenSlug(isOpen ? null : item.slug)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-display text-base font-semibold text-[#181A1F] sm:text-[17px]">
                {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 text-[#52555E] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#E5481E]' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: LOUVER_EASE }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[#F2F1EC] px-5 pt-3 pb-4 text-sm leading-relaxed text-[#52555E] sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

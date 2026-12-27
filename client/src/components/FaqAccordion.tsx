import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { FaqItem } from '../types/site';
import { LOUVER_EASE } from './MotionPrimitives';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openSlug, setOpenSlug] = useState<string | null>(items[0]?.slug ?? null);

  return (
    <div className="divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
      {items.map((item, idx) => {
        const isOpen = openSlug === item.slug;
        return (
          <div key={item.slug}>
            <button
              type="button"
              onClick={() => setOpenSlug(isOpen ? null : item.slug)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 py-6 text-left"
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-[11px] text-[#717378]">0{idx + 1}</span>
                <span
                  className={`font-display text-lg font-medium tracking-[-0.02em] transition-colors sm:text-xl ${
                    isOpen ? 'text-[#E5481E]' : 'text-[#111214] group-hover:text-[#E5481E]'
                  }`}
                >
                  {item.question}
                </span>
              </div>
              <Plus
                className={`mt-1 h-5 w-5 shrink-0 text-[#111214] transition-transform duration-300 ${
                  isOpen ? 'rotate-45 text-[#E5481E]' : ''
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
                  transition={{ duration: 0.3, ease: LOUVER_EASE }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pl-9 text-sm leading-relaxed text-[#45474B] sm:text-[15px]">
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

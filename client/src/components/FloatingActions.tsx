import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSiteData } from '../context/SiteDataContext';

export function FloatingActions() {
  const { data } = useSiteData();
  const primaryPhone = data.company.phones[0];
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center border border-[#111214] bg-[#F5F3EF]/95 shadow-[0_8px_24px_rgba(17,18,20,0.12)] backdrop-blur-md sm:right-6 sm:bottom-6">
      {primaryPhone && (
        <a
          href={primaryPhone.telHref}
          aria-label={`Call ${primaryPhone.displayNumber}`}
          className="inline-flex h-11 items-center gap-2 border-r border-[#DDD9D0] px-4 font-mono text-[11px] font-medium tracking-wider text-[#111214] uppercase transition hover:bg-[#111214] hover:text-[#F5F3EF]"
        >
          <Phone className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Call</span>
        </a>
      )}
      <a
        href={data.company.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="inline-flex h-11 items-center gap-2 bg-[#111214] px-4 font-mono text-[11px] font-medium tracking-wider text-[#F5F3EF] uppercase transition hover:bg-[#E5481E]"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center border-l border-[#DDD9D0] text-[#111214] transition hover:bg-[#E5481E] hover:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

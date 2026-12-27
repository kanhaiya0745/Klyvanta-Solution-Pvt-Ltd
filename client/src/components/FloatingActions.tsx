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
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 sm:right-6 sm:bottom-6">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D8D8D2] bg-white text-[#181A1F] shadow-md transition hover:bg-[#F2F1EC]"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      {primaryPhone && (
        <a
          href={primaryPhone.telHref}
          aria-label={`Call ${primaryPhone.displayNumber}`}
          className="inline-flex h-11 items-center gap-2 rounded-full border border-[#181A1F] bg-white px-4 text-sm font-semibold text-[#181A1F] shadow-md transition hover:bg-[#181A1F] hover:text-white"
        >
          <Phone className="h-4 w-4" />
          <span className="hidden sm:inline">Call Us</span>
        </a>
      )}
      <a
        href={data.company.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#1E8E3E] px-4 text-sm font-semibold text-white shadow-md transition hover:bg-[#177030]"
      >
        <MessageCircle className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}

import { Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { PageHero } from '../components/PageHero';
import { QuoteForm } from '../components/QuoteForm';
import { useSiteData } from '../context/SiteDataContext';

export function ContactPage() {
  const { data } = useSiteData();
  const [params] = useSearchParams();
  const presetService = params.get('service') ?? '';

  return (
    <>
      <PageHero
        eyebrow="Free Site Visit & Quote"
        title="Contact Us"
        subtitle="Call, WhatsApp, or send us a message — we will get back to you quickly."
        breadcrumb="Contact"
      />

      <section className="bg-[#FAFAF8] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <h2 className="font-display text-2xl font-bold text-[#181A1F] sm:text-3xl">
              Reach Us Directly
            </h2>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#6B6F79]">Phone Numbers</div>
                  <div className="mt-1.5 flex flex-col gap-1">
                    {data.company.phones.map((phone) => (
                      <a
                        key={phone.telHref}
                        href={phone.telHref}
                        className="font-display text-base font-bold text-[#181A1F] transition hover:text-[#E5481E]"
                      >
                        {phone.displayNumber}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#6B6F79]">Email</div>
                  <a
                    href={`mailto:${data.company.email}`}
                    className="mt-1 block break-all text-sm font-semibold text-[#181A1F] transition hover:text-[#E5481E]"
                  >
                    {data.company.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#E5481E]">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#6B6F79]">Office Address</div>
                  <p className="mt-1 text-sm leading-relaxed text-[#52555E]">
                    {data.company.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <Clock3 className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#6B6F79]">Working Hours</div>
                  <p className="mt-1 text-sm font-semibold text-[#181A1F]">
                    {data.company.workingHours}
                  </p>
                </div>
              </div>
            </div>

            <a
              href={data.company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E8E3E] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#177030]"
            >
              <MessageCircle className="h-5 w-5" />
              Chat with us on WhatsApp
            </a>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm defaultService={presetService} sourcePage="contact" />
          </div>
        </div>
      </section>
    </>
  );
}

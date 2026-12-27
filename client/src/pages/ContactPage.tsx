import { ArrowUpRight } from 'lucide-react';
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
        eyebrow="Free Site Survey & Quote"
        title="Contact Us"
        subtitle="Share your requirement and our team will get back to you."
        breadcrumb="Contact"
      />

      <section className="bg-[#F5F3EF] py-20">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#E5481E] uppercase">
              [ Directory ]
            </span>
            <h2 className="mt-2 font-display text-3xl font-medium text-[#111214] sm:text-4xl">
              Get your free quote
            </h2>

            <div className="mt-8 divide-y divide-[#DDD9D0] border-y border-[#DDD9D0]">
              <div className="py-6">
                <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#717378] uppercase">
                  Phone
                </div>
                <div className="mt-2 flex flex-col gap-1.5 font-mono text-lg text-[#111214]">
                  {data.company.phones.map((phone) => (
                    <a
                      key={phone.telHref}
                      href={phone.telHref}
                      className="transition hover:text-[#E5481E]"
                    >
                      {phone.displayNumber}
                    </a>
                  ))}
                </div>
              </div>

              <div className="py-6">
                <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#717378] uppercase">
                  Email
                </div>
                <a
                  href={`mailto:${data.company.email}`}
                  className="mt-2 block break-all text-base font-medium text-[#111214] underline underline-offset-4 transition hover:text-[#E5481E]"
                >
                  {data.company.email}
                </a>
              </div>

              <div className="py-6">
                <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#717378] uppercase">
                  Address
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#45474B]">
                  {data.company.address}
                </p>
              </div>

              <div className="py-6">
                <div className="font-mono text-[10.5px] tracking-[0.14em] text-[#717378] uppercase">
                  Working hours
                </div>
                <p className="mt-2 font-mono text-sm text-[#111214]">
                  {data.company.workingHours}
                </p>
              </div>
            </div>

            <a
              href={data.company.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex w-full items-center justify-between bg-[#111214] px-6 py-4 text-sm font-medium text-[#F5F3EF] transition hover:bg-[#E5481E]"
            >
              <span>Chat with us on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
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

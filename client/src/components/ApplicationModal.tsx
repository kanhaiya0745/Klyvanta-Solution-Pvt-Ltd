import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2, X } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { ApiError, submitCareerApplication } from '../lib/api';
import type { JobOpeningItem } from '../types/site';
import { LOUVER_EASE } from './MotionPrimitives';

export function ApplicationModal({
  job,
  onClose,
}: {
  job: JobOpeningItem | null;
  onClose: () => void;
}) {
  const { data } = useSiteData();
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [experienceSummary, setExperienceSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const resetAndClose = () => {
    setError(null);
    setSuccess(null);
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!job) return;
    setError(null);
    setSuccess(null);
    setSubmitting(true);
    try {
      const res = await submitCareerApplication({
        jobSlug: job.slug,
        roleTitle: job.title,
        applicantName: applicantName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        experienceSummary: experienceSummary.trim(),
      });
      setSuccess(res.message);
      setApplicantName('');
      setPhone('');
      setEmail('');
      setExperienceSummary('');
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError(`Could not reach the server. Please email your resume to ${data.company.email}.`);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {job && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex justify-end bg-[#111214]/55 backdrop-blur-[2px]"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: LOUVER_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col overflow-y-auto bg-[#F5F3EF] p-7 sm:p-10"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DDD9D0] pb-6">
              <div>
                <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#E5481E] uppercase">
                  {job.department} &middot; {job.location}
                </span>
                <h3 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#111214]">
                  {job.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close application panel"
                className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#DDD9D0] text-[#111214] transition hover:bg-[#111214] hover:text-[#F5F3EF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {success && (
              <div className="mt-6 flex items-start gap-3 border-l-2 border-emerald-600 bg-emerald-50 p-4 text-sm text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div className="mt-6 flex items-start gap-3 border-l-2 border-[#E5481E] bg-[#FDF1ED] p-4 text-sm text-[#5C1907]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-8 flex flex-1 flex-col space-y-6">
              <div>
                <label className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Your full name"
                  className="spec-input"
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="spec-input"
                  />
                </div>
                <div>
                  <label className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="spec-input"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                  Experience &amp; Qualification Summary *
                </label>
                <textarea
                  rows={5}
                  required
                  minLength={15}
                  value={experienceSummary}
                  onChange={(e) => setExperienceSummary(e.target.value)}
                  placeholder="Share your qualifications, years of experience, and relevant HVAC or accounting skills."
                  className="spec-input resize-y"
                />
              </div>

              <div className="mt-auto flex flex-col gap-4 border-t border-[#DDD9D0] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${data.company.email}?subject=${encodeURIComponent(`Application for ${job.title}`)}`}
                  className="font-mono text-[11px] text-[#595B60] uppercase underline underline-offset-4 transition hover:text-[#E5481E]"
                >
                  Or email resume
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-[#111214] px-7 py-3.5 text-sm font-medium text-[#F5F3EF] transition hover:bg-[#E5481E] disabled:opacity-65"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUpRight className="h-4 w-4" />}
                  Submit Application
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

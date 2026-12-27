import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, X } from 'lucide-react';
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
          className="fixed inset-0 z-50 flex justify-end bg-[#181A1F]/50 backdrop-blur-[2px]"
          onClick={resetAndClose}
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: LOUVER_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E5E0] pb-5">
              <div>
                <span className="text-xs font-semibold text-[#1E4D6B]">
                  {job.department} &middot; {job.location}
                </span>
                <h3 className="mt-1 font-display text-2xl font-bold text-[#181A1F]">
                  Apply: {job.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close application form"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F1EC] text-[#181A1F] transition hover:bg-[#181A1F] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {success && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <span>{success}</span>
              </div>
            )}

            {error && (
              <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 flex flex-1 flex-col space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Full Name *</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="Your full name"
                  className="form-field"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 9876543210"
                    className="form-field"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="form-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">
                  Your Experience &amp; Qualifications *
                </label>
                <textarea
                  rows={5}
                  required
                  minLength={15}
                  value={experienceSummary}
                  onChange={(e) => setExperienceSummary(e.target.value)}
                  placeholder="Tell us about your work experience, skills, and education."
                  className="form-field resize-y"
                />
              </div>

              <div className="mt-auto flex flex-col gap-3 border-t border-[#E5E5E0] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href={`mailto:${data.company.email}?subject=${encodeURIComponent(`Application for ${job.title}`)}`}
                  className="text-sm font-medium text-[#1E4D6B] underline underline-offset-2 hover:text-[#E5481E]"
                >
                  Or email your resume
                </a>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C83C16] disabled:opacity-65"
                >
                  {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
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

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, MessageCircle, X } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { ApiError, submitCareerApplication } from '../lib/api';
import type { JobOpeningItem } from '../types/site';
import { LOUVER_EASE } from './MotionPrimitives';

export function JobApplicationForm({
  defaultRole = '',
  jobSlug,
  onSuccess,
}: {
  defaultRole?: string;
  jobSlug?: string;
  onSuccess?: () => void;
}) {
  const { data } = useSiteData();
  const [applicantName, setApplicantName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [roleTitle, setRoleTitle] = useState(defaultRole || data.jobOpenings[0]?.title || 'General Application');
  const [resumeUrl, setResumeUrl] = useState('');
  const [experienceSummary, setExperienceSummary] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    message: string;
    emailStatus?: string;
    whatsappShareUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (defaultRole) setRoleTitle(defaultRole);
  }, [defaultRole]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessInfo(null);

    if (!/^https?:\/\/.+/i.test(resumeUrl.trim())) {
      setError('Please enter a valid Resume / CV link starting with https:// (for example, Google Drive, Dropbox, or LinkedIn).');
      return;
    }

    setSubmitting(true);
    try {
      const matchedJob = data.jobOpenings.find((j) => j.title === roleTitle);
      const res = await submitCareerApplication({
        jobSlug: jobSlug ?? matchedJob?.slug,
        roleTitle,
        applicantName: applicantName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        resumeUrl: resumeUrl.trim(),
        experienceSummary: experienceSummary.trim(),
      });
      setSuccessInfo({
        message: res.message,
        emailStatus: res.emailStatus,
        whatsappShareUrl: res.whatsappShareUrl,
      });
      setApplicantName('');
      setPhone('');
      setEmail('');
      setResumeUrl('');
      setExperienceSummary('');
      onSuccess?.();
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
    <form onSubmit={handleSubmit} className="space-y-4">
      {successInfo && (
        <div className="space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div>
              <p className="font-medium">{successInfo.message}</p>
              {successInfo.emailStatus === 'sent' && (
                <p className="mt-1 text-xs text-emerald-800">
                  Notification sent to {data.company.email}.
                </p>
              )}
            </div>
          </div>
          {successInfo.whatsappShareUrl && (
            <a
              href={successInfo.whatsappShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-7 inline-flex items-center gap-1.5 rounded-lg bg-[#1E8E3E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#177030]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Also Share on WhatsApp
            </a>
          )}
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Candidate Name *</label>
          <input
            type="text"
            required
            value={applicantName}
            onChange={(e) => setApplicantName(e.target.value)}
            placeholder="Your full name"
            className="form-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Mobile Number *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 9876543210"
            className="form-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
        <div>
          <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">
            Position Applied For *
          </label>
          <select
            required
            value={roleTitle}
            onChange={(e) => setRoleTitle(e.target.value)}
            className="form-field"
          >
            {data.jobOpenings.map((job) => (
              <option key={job.slug} value={job.title}>
                {job.title}
              </option>
            ))}
            <option value="General Application">General Application</option>
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">
          Resume / CV Link *
        </label>
        <input
          type="url"
          required
          value={resumeUrl}
          onChange={(e) => setResumeUrl(e.target.value)}
          placeholder="https://drive.google.com/... or LinkedIn / Dropbox PDF link"
          className="form-field"
        />
        <p className="mt-1 text-xs text-[#6B6F79]">
          Upload your CV to Google Drive / Dropbox (set viewing to &ldquo;Anyone with the link&rdquo;) and paste the link here.
        </p>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">
          Experience / Short Note (Optional)
        </label>
        <textarea
          rows={3}
          maxLength={3000}
          value={experienceSummary}
          onChange={(e) => setExperienceSummary(e.target.value)}
          placeholder="Briefly mention your years of experience, qualifications, or skills."
          className="form-field resize-y"
        />
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={`mailto:${data.company.email}?subject=${encodeURIComponent(`Application for ${roleTitle}`)}`}
          className="text-sm font-medium text-[#1E4D6B] underline underline-offset-2 hover:text-[#E5481E]"
        >
          Or email your resume directly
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
  );
}

export function ApplicationModal({
  job,
  onClose,
}: {
  job: JobOpeningItem | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {job && (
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
            className="flex h-full w-full max-w-lg flex-col overflow-y-auto bg-white p-6 sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#E5E5E0] pb-5">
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
                onClick={onClose}
                aria-label="Close application form"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F2F1EC] text-[#181A1F] transition hover:bg-[#181A1F] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <JobApplicationForm defaultRole={job.title} jobSlug={job.slug} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { AlertCircle, ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { useSiteData } from '../context/SiteDataContext';
import { ApiError, submitQuoteEnquiry } from '../lib/api';
import { SlideLabel } from './MotionPrimitives';

const INDIAN_PHONE_REGEX = /^(?:\+91[\s-]?)?[6-9][0-9]{9}$/;

export function QuoteForm({
  defaultService = '',
  sourcePage = 'contact',
  compact = false,
}: {
  defaultService?: string;
  sourcePage?: string;
  compact?: boolean;
}) {
  const { data } = useSiteData();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState(defaultService);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService && data.quoteServiceOptions.includes(defaultService)) {
      setServiceRequired(defaultService);
    }
  }, [defaultService, data.quoteServiceOptions]);

  const validate = () => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = 'Please enter your full name.';
    if (!INDIAN_PHONE_REGEX.test(phone.trim())) {
      errors.phone =
        'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!serviceRequired) errors.serviceRequired = 'Please select a service.';
    if (message.trim().length < 10) {
      errors.message = 'Please enter your project details (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError(null);
    setSuccessMsg(null);

    const errors = validate();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await submitQuoteEnquiry({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        serviceRequired,
        message: message.trim(),
        sourcePage,
        website,
      });
      setSuccessMsg(res.message);
      setFullName('');
      setPhone('');
      setEmail('');
      setServiceRequired('');
      setMessage('');
      setFieldErrors({});
    } catch (err) {
      if (err instanceof ApiError) {
        setServerError(err.message);
        if (err.fieldErrors) {
          const mapped: Record<string, string> = {};
          for (const [k, vals] of Object.entries(err.fieldErrors)) {
            if (vals && vals[0]) mapped[k] = vals[0];
          }
          setFieldErrors(mapped);
        }
      } else {
        setServerError(
          `Unable to reach the server right now. Please call ${data.company.phones[0]?.displayNumber ?? ''} or email ${data.company.email}.`,
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`border border-[#DDD9D0] bg-white ${compact ? 'p-6 sm:p-9' : 'p-7 sm:p-11'}`}
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      <div className="flex items-baseline justify-between border-b border-[#DDD9D0] pb-5">
        <div>
          <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#E5481E] uppercase">
            Specification Sheet
          </span>
          <h2 className="mt-1.5 font-display text-2xl font-medium tracking-[-0.03em] text-[#111214] sm:text-3xl">
            Let&apos;s Discuss Your Requirements
          </h2>
        </div>
      </div>

      <p className="mt-4 text-sm text-[#595B60]">
        Tell us a little about your project. Our team will get back to you with the right next steps.
      </p>

      {successMsg && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 border-l-2 border-emerald-600 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
          <span>{successMsg}</span>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 border-l-2 border-[#E5481E] bg-[#FDF1ED] p-4 text-sm text-[#5C1907]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#E5481E]" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`name-${sourcePage}`}
            className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase"
          >
            01 / Full Name *
          </label>
          <input
            id={`name-${sourcePage}`}
            type="text"
            placeholder="Your name"
            maxLength={120}
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.fullName) setFieldErrors((p) => ({ ...p, fullName: '' }));
            }}
            className={`spec-input ${fieldErrors.fullName ? 'border-b-[#E5481E]' : ''}`}
            autoComplete="name"
            required
          />
          {fieldErrors.fullName && (
            <p className="mt-1.5 text-xs text-[#E5481E]">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`phone-${sourcePage}`}
            className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase"
          >
            02 / Phone Number *
          </label>
          <input
            id={`phone-${sourcePage}`}
            type="tel"
            placeholder="+91 9876543210"
            maxLength={16}
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
            }}
            className={`spec-input ${fieldErrors.phone ? 'border-b-[#E5481E]' : ''}`}
            autoComplete="tel"
            required
          />
          {fieldErrors.phone && (
            <p className="mt-1.5 text-xs text-[#E5481E]">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`email-${sourcePage}`}
            className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase"
          >
            03 / Email (Optional)
          </label>
          <input
            id={`email-${sourcePage}`}
            type="email"
            placeholder="you@example.com"
            maxLength={160}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
            }}
            className={`spec-input ${fieldErrors.email ? 'border-b-[#E5481E]' : ''}`}
            autoComplete="email"
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-[#E5481E]">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label
            htmlFor={`service-${sourcePage}`}
            className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase"
          >
            04 / Service Required *
          </label>
          <select
            id={`service-${sourcePage}`}
            value={serviceRequired}
            onChange={(e) => {
              setServiceRequired(e.target.value);
              if (fieldErrors.serviceRequired) {
                setFieldErrors((p) => ({ ...p, serviceRequired: '' }));
              }
            }}
            className={`spec-input ${fieldErrors.serviceRequired ? 'border-b-[#E5481E]' : ''}`}
            required
          >
            <option value="" disabled>
              Select a service
            </option>
            {data.quoteServiceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.serviceRequired && (
            <p className="mt-1.5 text-xs text-[#E5481E]">{fieldErrors.serviceRequired}</p>
          )}
        </div>
      </div>

      <div className="mt-7">
        <label
          htmlFor={`message-${sourcePage}`}
          className="block font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase"
        >
          05 / Project Details *
        </label>
        <textarea
          id={`message-${sourcePage}`}
          rows={compact ? 3 : 4}
          maxLength={3000}
          placeholder="Tell us about your space, capacity need, or maintenance requirement"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: '' }));
          }}
          className={`spec-input resize-y ${fieldErrors.message ? 'border-b-[#E5481E]' : ''}`}
          required
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-[#E5481E]">{fieldErrors.message}</p>
        )}
      </div>

      <div className="mt-9 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex items-center gap-2.5 bg-[#111214] px-8 py-4 text-sm font-medium text-[#F5F3EF] transition-colors hover:bg-[#E5481E] disabled:opacity-65"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Enquiry...</span>
            </>
          ) : (
            <SlideLabel>
              <span>Send Enquiry</span>
              <ArrowUpRight className="h-4 w-4" />
            </SlideLabel>
          )}
        </button>

        <p className="font-mono text-[11px] text-[#717378]">
          Your details are only used to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}

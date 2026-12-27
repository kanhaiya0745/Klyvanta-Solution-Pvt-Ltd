import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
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
      className={`rounded-2xl border border-[#E5E5E0] bg-white shadow-[0_8px_30px_rgba(24,26,31,0.04)] ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-9'
      }`}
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

      <h2 className="font-display text-2xl font-bold text-[#181A1F] sm:text-3xl">
        Request a Free Quote &amp; Site Visit
      </h2>
      <p className="mt-2 text-sm text-[#52555E]">
        Tell us a little about your project. Our team will get back to you with the right next steps.
      </p>

      {successMsg && (
        <div
          role="status"
          className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <span>{successMsg}</span>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
          <span>{serverError}</span>
        </div>
      )}

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`name-${sourcePage}`} className="mb-1.5 block text-sm font-medium text-[#181A1F]">
            Full Name *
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
            className={`form-field ${fieldErrors.fullName ? 'border-red-500' : ''}`}
            autoComplete="name"
            required
          />
          {fieldErrors.fullName && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.fullName}</p>
          )}
        </div>

        <div>
          <label htmlFor={`phone-${sourcePage}`} className="mb-1.5 block text-sm font-medium text-[#181A1F]">
            Phone Number *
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
            className={`form-field ${fieldErrors.phone ? 'border-red-500' : ''}`}
            autoComplete="tel"
            required
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor={`email-${sourcePage}`} className="mb-1.5 block text-sm font-medium text-[#181A1F]">
            Email Address (Optional)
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
            className={`form-field ${fieldErrors.email ? 'border-red-500' : ''}`}
            autoComplete="email"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor={`service-${sourcePage}`} className="mb-1.5 block text-sm font-medium text-[#181A1F]">
            What do you need? *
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
            className={`form-field ${fieldErrors.serviceRequired ? 'border-red-500' : ''}`}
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
            <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.serviceRequired}</p>
          )}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor={`message-${sourcePage}`} className="mb-1.5 block text-sm font-medium text-[#181A1F]">
          Tell us about your project *
        </label>
        <textarea
          id={`message-${sourcePage}`}
          rows={compact ? 3 : 4}
          maxLength={3000}
          placeholder="Example: Need 2 split ACs installed in my home or a VRF quote for our office"
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: '' }));
          }}
          className={`form-field resize-y ${fieldErrors.message ? 'border-red-500' : ''}`}
          required
        />
        {fieldErrors.message && (
          <p className="mt-1 text-xs font-medium text-red-600">{fieldErrors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={submitting}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E5481E] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(229,72,30,0.22)] transition hover:bg-[#C83C16] disabled:opacity-65 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <SlideLabel>
              <span>Send Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </SlideLabel>
          )}
        </button>

        <p className="text-xs text-[#6B6F79]">
          Your details are only used to respond to this enquiry.
        </p>
      </div>
    </form>
  );
}

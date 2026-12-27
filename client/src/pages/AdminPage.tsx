import { AlertCircle, CheckCircle2, KeyRound, Loader2, RefreshCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { PageHero } from '../components/PageHero';
import {
  ApiError,
  fetchApplications,
  fetchEnquiries,
  fetchHealth,
  updateApplicationStatus,
  updateEnquiryStatus,
} from '../lib/api';
import type {
  CareerApplicationRecord,
  HealthResponse,
  QuoteEnquiryRecord,
} from '../types/site';

export function AdminPage() {
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [token, setToken] = useState('');
  const [tab, setTab] = useState<'enquiries' | 'applications'>('enquiries');
  const [enquiries, setEnquiries] = useState<QuoteEnquiryRecord[]>([]);
  const [applications, setApplications] = useState<CareerApplicationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async (activeToken: string) => {
    setLoading(true);
    setError(null);
    try {
      const h = await fetchHealth();
      setHealth(h);
      if (h.db.connected) {
        const [eqs, apps] = await Promise.all([
          fetchEnquiries(activeToken),
          fetchApplications(activeToken),
        ]);
        setEnquiries(eqs);
        setApplications(apps);
      } else {
        setEnquiries([]);
        setApplications([]);
      }
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.message);
      } else {
        setError('Unable to reach the API server right now.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData('');
  }, [loadData]);

  const handleEnquiryStatus = async (id: number, status: QuoteEnquiryRecord['status']) => {
    try {
      await updateEnquiryStatus(id, status, token);
      setEnquiries((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update enquiry status.');
    }
  };

  const handleAppStatus = async (id: number, status: CareerApplicationRecord['status']) => {
    try {
      await updateApplicationStatus(id, status, token);
      setApplications((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update application status.');
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Internal"
        title="Staff Portal"
        subtitle="View and manage customer quote requests and job applications."
        breadcrumb="Staff Portal"
      />

      <section className="bg-[#FAFAF8] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5E5E0] bg-white p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              {health?.db.connected ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E5481E]" />
              )}
              <div>
                <div className="text-sm font-semibold text-[#181A1F]">
                  {health?.db.connected
                    ? `Database Connected (${health.db.database})`
                    : 'Database Not Connected'}
                </div>
                <p className="mt-0.5 text-xs text-[#52555E]">
                  {health?.db.connected
                    ? `Ready to view and update customer submissions.`
                    : health?.db.error ?? 'Please connect MySQL or Cloudflare D1.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {health?.adminAuthEnabled && (
                <div className="relative flex items-center">
                  <KeyRound className="pointer-events-none absolute left-3 h-4 w-4 text-[#6B6F79]" />
                  <input
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Admin Token"
                    className="rounded-xl border border-[#D8D8D2] bg-[#FAFAF8] py-2 pr-3 pl-9 text-sm focus:border-[#1E4D6B] focus:outline-none"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => loadData(token)}
                disabled={loading}
                className="inline-flex items-center gap-2 rounded-xl bg-[#181A1F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#E5481E] disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
                Refresh
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
              {error}
            </div>
          )}

          <div className="mt-7 flex gap-2">
            <button
              type="button"
              onClick={() => setTab('enquiries')}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                tab === 'enquiries'
                  ? 'bg-[#181A1F] text-white'
                  : 'border border-[#E5E5E0] bg-white text-[#52555E] hover:text-[#181A1F]'
              }`}
            >
              Quote Requests ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('applications')}
              className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${
                tab === 'applications'
                  ? 'bg-[#181A1F] text-white'
                  : 'border border-[#E5E5E0] bg-white text-[#52555E] hover:text-[#181A1F]'
              }`}
            >
              Job Applications ({applications.length})
            </button>
          </div>

          <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E5E0] bg-white">
            {tab === 'enquiries' ? (
              enquiries.length === 0 ? (
                <p className="p-10 text-center text-sm text-[#6B6F79]">
                  {health?.db.connected
                    ? 'No quote requests received yet.'
                    : 'Connect the database to view quote requests.'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#E5E5E0] bg-[#FAFAF8] text-xs font-semibold text-[#52555E]">
                      <tr>
                        <th className="px-5 py-3.5">Customer</th>
                        <th className="px-5 py-3.5">Service</th>
                        <th className="px-5 py-3.5">Message</th>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5E0]">
                      {enquiries.map((eq) => (
                        <tr key={eq.id} className="align-top">
                          <td className="px-5 py-4">
                            <div className="font-semibold text-[#181A1F]">{eq.fullName}</div>
                            <div className="text-xs text-[#52555E]">{eq.phone}</div>
                            {eq.email && <div className="text-xs text-[#6B6F79]">{eq.email}</div>}
                          </td>
                          <td className="px-5 py-4 text-xs font-medium text-[#181A1F]">
                            {eq.serviceRequired}
                          </td>
                          <td className="max-w-sm px-5 py-4 text-sm text-[#52555E]">
                            {eq.message}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-xs text-[#6B6F79]">
                            {new Date(eq.createdAt).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={eq.status}
                              onChange={(e) =>
                                handleEnquiryStatus(
                                  eq.id,
                                  e.target.value as QuoteEnquiryRecord['status'],
                                )
                              }
                              className="rounded-lg border border-[#D8D8D2] bg-white px-2.5 py-1.5 text-xs font-medium text-[#181A1F]"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="quoted">Quoted</option>
                              <option value="closed">Closed</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )
            ) : applications.length === 0 ? (
              <p className="p-10 text-center text-sm text-[#6B6F79]">
                {health?.db.connected
                  ? 'No job applications received yet.'
                  : 'Connect the database to view job applications.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#E5E5E0] bg-[#FAFAF8] text-xs font-semibold text-[#52555E]">
                    <tr>
                      <th className="px-5 py-3.5">Applicant</th>
                      <th className="px-5 py-3.5">Role</th>
                      <th className="px-5 py-3.5">Experience</th>
                      <th className="px-5 py-3.5">Date</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E5E0]">
                    {applications.map((app) => (
                      <tr key={app.id} className="align-top">
                        <td className="px-5 py-4">
                          <div className="font-semibold text-[#181A1F]">{app.applicantName}</div>
                          <div className="text-xs text-[#52555E]">{app.phone}</div>
                          <div className="text-xs text-[#6B6F79]">{app.email}</div>
                        </td>
                        <td className="px-5 py-4 text-xs font-medium text-[#181A1F]">
                          {app.roleTitle}
                        </td>
                        <td className="max-w-sm px-5 py-4 text-sm text-[#52555E]">
                          {app.experienceSummary}
                        </td>
                        <td className="px-5 py-4 whitespace-nowrap text-xs text-[#6B6F79]">
                          {new Date(app.createdAt).toLocaleDateString()}
                        </td>
                        <td className="px-5 py-4">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleAppStatus(
                                app.id,
                                e.target.value as CareerApplicationRecord['status'],
                              )
                            }
                            className="rounded-lg border border-[#D8D8D2] bg-white px-2.5 py-1.5 text-xs font-medium text-[#181A1F]"
                          >
                            <option value="received">Received</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="interviewing">Interviewing</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

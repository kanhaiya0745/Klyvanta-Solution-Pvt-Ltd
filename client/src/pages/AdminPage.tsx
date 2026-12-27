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
        setError('Unable to reach the Express API server. Run `npm run dev` to start backend and frontend.');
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
        eyebrow="Node / Express + MySQL"
        title="Staff Portal"
        subtitle="Manage quote enquiries and career applications stored in MySQL."
        breadcrumb="Staff Portal"
      />

      <section className="bg-[#F5F3EF] py-14">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 border border-[#DDD9D0] bg-white p-6 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              {health?.db.connected ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              ) : (
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#E5481E]" />
              )}
              <div>
                <div className="font-mono text-xs font-semibold tracking-wider text-[#111214] uppercase">
                  {health?.db.connected
                    ? `MySQL Connected · ${health.db.database}`
                    : 'MySQL Not Connected'}
                </div>
                <p className="mt-1 font-mono text-[11px] text-[#595B60]">
                  {health?.db.connected
                    ? `${health.db.host}:${health.db.port}`
                    : health?.db.error ??
                      'Start MySQL locally, configure server/.env, and run `npm run db:init`.'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {health?.adminAuthEnabled && (
                <div className="relative flex items-center">
                  <KeyRound className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#717378]" />
                  <input
                    type="password"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    placeholder="Admin Token"
                    className="border border-[#DDD9D0] bg-[#F5F3EF] py-2 pr-3 pl-8 font-mono text-xs focus:border-[#111214] focus:outline-none"
                  />
                </div>
              )}
              <button
                type="button"
                onClick={() => loadData(token)}
                disabled={loading}
                className="inline-flex items-center gap-2 bg-[#111214] px-5 py-2.5 font-mono text-[11px] tracking-wider text-[#F5F3EF] uppercase transition hover:bg-[#E5481E] disabled:opacity-60"
              >
                {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
                Refresh
              </button>
            </div>
          </div>

          {error && (
            <div className="mt-4 border-l-2 border-[#E5481E] bg-[#FDF1ED] p-4 text-sm text-[#5C1907]">
              {error}
            </div>
          )}

          <div className="mt-8 flex border-b border-[#DDD9D0]">
            <button
              type="button"
              onClick={() => setTab('enquiries')}
              className={`border-b-2 px-6 py-3 font-mono text-xs tracking-wider uppercase transition ${
                tab === 'enquiries'
                  ? 'border-[#E5481E] text-[#111214]'
                  : 'border-transparent text-[#717378] hover:text-[#111214]'
              }`}
            >
              Quote Enquiries ({enquiries.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('applications')}
              className={`border-b-2 px-6 py-3 font-mono text-xs tracking-wider uppercase transition ${
                tab === 'applications'
                  ? 'border-[#E5481E] text-[#111214]'
                  : 'border-transparent text-[#717378] hover:text-[#111214]'
              }`}
            >
              Career Applications ({applications.length})
            </button>
          </div>

          <div className="mt-6 border border-[#DDD9D0] bg-white">
            {tab === 'enquiries' ? (
              enquiries.length === 0 ? (
                <p className="p-10 text-center font-mono text-xs text-[#717378] uppercase">
                  {health?.db.connected
                    ? 'No quote enquiries received yet.'
                    : 'Connect MySQL to view and manage live quote enquiries.'}
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#DDD9D0] bg-[#F5F3EF] font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                      <tr>
                        <th className="px-5 py-3.5">Client</th>
                        <th className="px-5 py-3.5">Service</th>
                        <th className="px-5 py-3.5">Message</th>
                        <th className="px-5 py-3.5">Date</th>
                        <th className="px-5 py-3.5">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDD9D0]">
                      {enquiries.map((eq) => (
                        <tr key={eq.id} className="align-top">
                          <td className="px-5 py-4">
                            <div className="font-medium text-[#111214]">{eq.fullName}</div>
                            <div className="font-mono text-xs text-[#595B60]">{eq.phone}</div>
                            {eq.email && <div className="text-xs text-[#717378]">{eq.email}</div>}
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-[#111214]">
                            {eq.serviceRequired}
                          </td>
                          <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-[#45474B]">
                            {eq.message}
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-[#717378] whitespace-nowrap">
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
                              className="border border-[#DDD9D0] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111214]"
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
              <p className="p-10 text-center font-mono text-xs text-[#717378] uppercase">
                {health?.db.connected
                  ? 'No career applications received yet.'
                  : 'Connect MySQL to view and manage live career applications.'}
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#DDD9D0] bg-[#F5F3EF] font-mono text-[10.5px] tracking-[0.12em] text-[#595B60] uppercase">
                    <tr>
                      <th className="px-5 py-3.5">Applicant</th>
                      <th className="px-5 py-3.5">Role</th>
                      <th className="px-5 py-3.5">Experience</th>
                      <th className="px-5 py-3.5">Date</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDD9D0]">
                    {applications.map((app) => (
                      <tr key={app.id} className="align-top">
                        <td className="px-5 py-4">
                          <div className="font-medium text-[#111214]">{app.applicantName}</div>
                          <div className="font-mono text-xs text-[#595B60]">{app.phone}</div>
                          <div className="text-xs text-[#717378]">{app.email}</div>
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-[#111214]">
                          {app.roleTitle}
                        </td>
                        <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-[#45474B]">
                          {app.experienceSummary}
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-[#717378] whitespace-nowrap">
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
                            className="border border-[#DDD9D0] bg-white px-2.5 py-1.5 font-mono text-xs text-[#111214]"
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

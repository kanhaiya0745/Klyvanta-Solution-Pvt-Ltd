import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  Settings,
  Trash2,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { PageHero } from '../components/PageHero';
import { useSiteData } from '../context/SiteDataContext';
import {
  ApiError,
  adminLogin,
  checkAdminSession,
  deleteApplication,
  deleteEnquiry,
  fetchApplications,
  fetchEnquiries,
  fetchHealth,
  saveCmsSection,
  updateApplicationStatus,
  updateEnquiryStatus,
} from '../lib/api';
import type {
  CareerApplicationRecord,
  CompanyProfile,
  FaqItem,
  HealthResponse,
  JobOpeningItem,
  QuoteEnquiryRecord,
  ServiceItem,
  TestimonialItem,
} from '../types/site';

const SESSION_KEY = 'klyvanta_admin_session_token';

function isSafeUrl(raw: string | null | undefined): raw is string {
  if (!raw) return false;
  try {
    const u = new URL(raw);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function downloadCsv(filename: string, headers: string[], rows: string[][]) {
  const esc = (v: string) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(','), ...rows.map((r) => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

type AdminTab = 'overview' | 'enquiries' | 'applications' | 'content' | 'settings';
type CmsSubTab = 'company' | 'services' | 'jobs' | 'faqs' | 'testimonials';

const ENQUIRY_BADGE: Record<QuoteEnquiryRecord['status'], string> = {
  new: 'bg-amber-100 text-amber-900 border-amber-200',
  contacted: 'bg-sky-100 text-sky-900 border-sky-200',
  quoted: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  closed: 'bg-emerald-100 text-emerald-900 border-emerald-200',
};

const APP_BADGE: Record<CareerApplicationRecord['status'], string> = {
  received: 'bg-amber-100 text-amber-900 border-amber-200',
  shortlisted: 'bg-sky-100 text-sky-900 border-sky-200',
  interviewing: 'bg-indigo-100 text-indigo-900 border-indigo-200',
  closed: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function AdminPage() {
  const { data: siteData, refreshSiteData } = useSiteData();
  const [health, setHealth] = useState<HealthResponse | null>(null);
  const [token, setToken] = useState<string>(() => sessionStorage.getItem(SESSION_KEY) ?? '');
  const [authedEmail, setAuthedEmail] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('klyvantasolutionpvtltd@gmail.com');
  const [loginPassword, setLoginPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Workspace state
  const [tab, setTab] = useState<AdminTab>('overview');
  const [cmsTab, setCmsTab] = useState<CmsSubTab>('company');
  const [enquiries, setEnquiries] = useState<QuoteEnquiryRecord[]>([]);
  const [applications, setApplications] = useState<CareerApplicationRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Filters
  const [eqSearch, setEqSearch] = useState('');
  const [eqStatus, setEqStatus] = useState<'all' | QuoteEnquiryRecord['status']>('all');
  const [appSearch, setAppSearch] = useState('');
  const [appStatus, setAppStatus] = useState<'all' | CareerApplicationRecord['status']>('all');

  // CMS local draft states
  const [companyDraft, setCompanyDraft] = useState<CompanyProfile>(siteData.company);
  const [servicesDraft, setServicesDraft] = useState<ServiceItem[]>(siteData.services);
  const [jobsDraft, setJobsDraft] = useState<JobOpeningItem[]>(siteData.jobOpenings);
  const [faqsDraft, setFaqsDraft] = useState<FaqItem[]>(siteData.faqs);
  const [reviewsDraft, setReviewsDraft] = useState<TestimonialItem[]>(siteData.testimonials);
  const [savingCms, setSavingCms] = useState(false);

  useEffect(() => {
    setCompanyDraft(siteData.company);
    setServicesDraft(siteData.services);
    setJobsDraft(siteData.jobOpenings);
    setFaqsDraft(siteData.faqs);
    setReviewsDraft(siteData.testimonials);
  }, [siteData]);

  const loadWorkspace = useCallback(async (activeToken: string) => {
    setLoadingData(true);
    try {
      const [h, eqs, apps] = await Promise.all([
        fetchHealth(),
        fetchEnquiries(activeToken),
        fetchApplications(activeToken),
      ]);
      setHealth(h);
      setEnquiries(eqs);
      setApplications(apps);
    } catch (err) {
      if (err instanceof ApiError && (err.status === 401 || err.status === 403)) {
        sessionStorage.removeItem(SESSION_KEY);
        setToken('');
        setAuthedEmail(null);
      }
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to load admin records.',
      });
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const h = await fetchHealth();
        if (!active) return;
        setHealth(h);
        if (token) {
          const me = await checkAdminSession(token);
          if (!active) return;
          setAuthedEmail(me.email);
          await loadWorkspace(token);
        }
      } catch {
        if (!active) return;
        sessionStorage.removeItem(SESSION_KEY);
        setToken('');
        setAuthedEmail(null);
      } finally {
        if (active) setCheckingAuth(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [loadWorkspace, token]);

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setBanner(null);
    try {
      const res = await adminLogin(loginEmail.trim(), loginPassword);
      sessionStorage.setItem(SESSION_KEY, res.token);
      setToken(res.token);
      setAuthedEmail(res.email);
      setLoginPassword('');
      await loadWorkspace(res.token);
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : 'Sign-in failed. Please try again.',
      });
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setToken('');
    setAuthedEmail(null);
    setEnquiries([]);
    setApplications([]);
    setBanner(null);
  };

  const handleEnquiryStatus = async (id: number, status: QuoteEnquiryRecord['status']) => {
    try {
      await updateEnquiryStatus(id, status, token);
      setEnquiries((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setBanner({ type: 'ok', text: `Enquiry #${id} marked as ${status}.` });
    } catch (err) {
      setBanner({ type: 'err', text: err instanceof Error ? err.message : 'Update failed.' });
    }
  };

  const handleDeleteEnquiry = async (id: number) => {
    if (!window.confirm('Delete this customer enquiry permanently?')) return;
    try {
      await deleteEnquiry(id, token);
      setEnquiries((prev) => prev.filter((r) => r.id !== id));
      setBanner({ type: 'ok', text: 'Enquiry deleted.' });
    } catch (err) {
      setBanner({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    }
  };

  const handleAppStatus = async (id: number, status: CareerApplicationRecord['status']) => {
    try {
      await updateApplicationStatus(id, status, token);
      setApplications((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
      setBanner({ type: 'ok', text: `Application #${id} marked as ${status}.` });
    } catch (err) {
      setBanner({ type: 'err', text: err instanceof Error ? err.message : 'Update failed.' });
    }
  };

  const handleDeleteApp = async (id: number) => {
    if (!window.confirm('Delete this job application permanently?')) return;
    try {
      await deleteApplication(id, token);
      setApplications((prev) => prev.filter((r) => r.id !== id));
      setBanner({ type: 'ok', text: 'Application deleted.' });
    } catch (err) {
      setBanner({ type: 'err', text: err instanceof Error ? err.message : 'Delete failed.' });
    }
  };

  const handleSaveCms = async (key: string, value: unknown, label: string) => {
    setSavingCms(true);
    setBanner(null);
    try {
      await saveCmsSection(key, value, token);
      await refreshSiteData();
      setBanner({ type: 'ok', text: `${label} saved and published live!` });
    } catch (err) {
      setBanner({
        type: 'err',
        text: err instanceof Error ? err.message : `Failed to save ${label}.`,
      });
    } finally {
      setSavingCms(false);
    }
  };

  const filteredEnquiries = useMemo(() => {
    const q = eqSearch.trim().toLowerCase();
    return enquiries.filter((r) => {
      if (eqStatus !== 'all' && r.status !== eqStatus) return false;
      if (!q) return true;
      return (
        r.fullName.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        (r.email ?? '').toLowerCase().includes(q) ||
        r.serviceRequired.toLowerCase().includes(q) ||
        r.message.toLowerCase().includes(q)
      );
    });
  }, [enquiries, eqSearch, eqStatus]);

  const filteredApps = useMemo(() => {
    const q = appSearch.trim().toLowerCase();
    return applications.filter((r) => {
      if (appStatus !== 'all' && r.status !== appStatus) return false;
      if (!q) return true;
      return (
        r.applicantName.toLowerCase().includes(q) ||
        r.phone.toLowerCase().includes(q) ||
        r.email.toLowerCase().includes(q) ||
        r.roleTitle.toLowerCase().includes(q)
      );
    });
  }, [applications, appSearch, appStatus]);

  const newEnquiryCount = enquiries.filter((e) => e.status === 'new').length;
  const shortlistedCount = applications.filter((a) => a.status === 'shortlisted').length;

  if (checkingAuth) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-[#FAFAF8]">
        <Loader2 className="h-6 w-6 animate-spin text-[#1E4D6B]" />
      </div>
    );
  }

  // Unauthenticated Sign-In Screen
  if (!authedEmail) {
    return (
      <>
        <PageHero
          eyebrow="Secure Administration"
          title="Admin Panel Login"
          subtitle="Sign in to manage website content, customer enquiries, and job applications."
          breadcrumb="Admin Panel"
        />

        <section className="bg-[#FAFAF8] py-14">
          <div className="mx-auto max-w-md px-4">
            <div className="rounded-2xl border border-[#E5E5E0] bg-white p-7 shadow-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EBF2F7] text-[#1E4D6B]">
                  <Lock className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-display text-xl font-bold text-[#181A1F]">Administrator Sign In</h2>
                  <p className="text-xs text-[#52555E]">Klyvanta Solution Pvt Ltd</p>
                </div>
              </div>

              {health && !health.adminAuthEnabled && (
                <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                  <strong className="block text-sm font-semibold">One-time password setup needed</strong>
                  Run this command once to set your Admin Panel password securely on Cloudflare:
                  <code className="mt-2 block overflow-x-auto rounded bg-amber-100 px-2.5 py-1.5 font-mono text-[11px]">
                    npx wrangler secret put ADMIN_PASSWORD --name klyvanta-solution-hvac
                  </code>
                </div>
              )}

              {banner && (
                <div className="mb-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-900">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  <span>{banner.text}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    className="form-field"
                    autoComplete="username"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-[#181A1F]">Password</label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="form-field"
                    autoComplete="current-password"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loggingIn}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#181A1F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E5481E] disabled:opacity-65"
                >
                  {loggingIn && <Loader2 className="h-4 w-4 animate-spin" />}
                  Sign In to Admin Panel
                </button>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  const navButtons: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'enquiries', label: 'Enquiries', icon: Mail, badge: newEnquiryCount || undefined },
    { id: 'applications', label: 'Applications', icon: Briefcase, badge: applications.length || undefined },
    { id: 'content', label: 'Website Content', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <>
      <section className="border-b border-[#E5E5E0] bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-[#181A1F]">Admin Panel</h1>
            <p className="text-xs text-[#52555E]">Signed in as {authedEmail}</p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadWorkspace(token)}
              disabled={loadingData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8D8D2] bg-white px-3.5 py-2 text-xs font-semibold text-[#181A1F] transition hover:bg-[#F2F1EC]"
            >
              {loadingData ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <RefreshCw className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#181A1F] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#E5481E]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile-friendly horizontal tab bar */}
        <div className="mx-auto max-w-7xl overflow-x-auto px-4 sm:px-6">
          <div className="flex min-w-max gap-1">
            {navButtons.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold whitespace-nowrap transition ${
                    active
                      ? 'border-[#E5481E] text-[#181A1F]'
                      : 'border-transparent text-[#52555E] hover:text-[#181A1F]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-[#EBF2F7] px-2 py-0.5 text-[11px] font-bold text-[#1E4D6B]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="min-h-[60vh] bg-[#FAFAF8] py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {banner && (
            <div
              role="status"
              className={`mb-6 flex items-center justify-between gap-3 rounded-xl border p-4 text-sm ${
                banner.type === 'ok'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                  : 'border-red-200 bg-red-50 text-red-900'
              }`}
            >
              <div className="flex items-center gap-2">
                {banner.type === 'ok' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                )}
                <span>{banner.text}</span>
              </div>
              <button type="button" onClick={() => setBanner(null)} className="text-xs font-semibold underline">
                Dismiss
              </button>
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {tab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                <button
                  type="button"
                  onClick={() => setTab('enquiries')}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-5 text-left transition hover:border-[#1E4D6B]"
                >
                  <div className="text-xs font-semibold text-[#52555E]">Total Enquiries</div>
                  <div className="mt-2 font-display text-3xl font-bold text-[#181A1F]">{enquiries.length}</div>
                  <div className="mt-1 text-xs font-medium text-[#E5481E]">{newEnquiryCount} new</div>
                </button>
                <button
                  type="button"
                  onClick={() => setTab('applications')}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-5 text-left transition hover:border-[#1E4D6B]"
                >
                  <div className="text-xs font-semibold text-[#52555E]">Job Applications</div>
                  <div className="mt-2 font-display text-3xl font-bold text-[#181A1F]">{applications.length}</div>
                  <div className="mt-1 text-xs font-medium text-[#1E4D6B]">{shortlistedCount} shortlisted</div>
                </button>
                <button
                  type="button"
                  onClick={() => { setTab('content'); setCmsTab('services'); }}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-5 text-left transition hover:border-[#1E4D6B]"
                >
                  <div className="text-xs font-semibold text-[#52555E]">Active Services</div>
                  <div className="mt-2 font-display text-3xl font-bold text-[#181A1F]">{siteData.services.length}</div>
                  <div className="mt-1 text-xs text-[#6B6F79]">Editable in CMS</div>
                </button>
                <button
                  type="button"
                  onClick={() => { setTab('content'); setCmsTab('jobs'); }}
                  className="rounded-2xl border border-[#E5E5E0] bg-white p-5 text-left transition hover:border-[#1E4D6B]"
                >
                  <div className="text-xs font-semibold text-[#52555E]">Open Job Roles</div>
                  <div className="mt-2 font-display text-3xl font-bold text-[#181A1F]">{siteData.jobOpenings.length}</div>
                  <div className="mt-1 text-xs text-[#6B6F79]">Editable in CMS</div>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#181A1F]">Latest Enquiries</h2>
                    <button type="button" onClick={() => setTab('enquiries')} className="text-xs font-semibold text-[#E5481E]">
                      View all
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-[#E5E5E0]">
                    {enquiries.slice(0, 4).map((eq) => (
                      <div key={eq.id} className="py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#181A1F]">{eq.fullName}</span>
                          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${ENQUIRY_BADGE[eq.status]}`}>
                            {eq.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#52555E]">{eq.serviceRequired} &middot; {eq.phone}</p>
                      </div>
                    ))}
                    {enquiries.length === 0 && <p className="py-6 text-center text-sm text-[#6B6F79]">No enquiries yet.</p>}
                  </div>
                </div>

                <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#181A1F]">Latest Job Applications</h2>
                    <button type="button" onClick={() => setTab('applications')} className="text-xs font-semibold text-[#E5481E]">
                      View all
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-[#E5E5E0]">
                    {applications.slice(0, 4).map((app) => (
                      <div key={app.id} className="py-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[#181A1F]">{app.applicantName}</span>
                          <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize ${APP_BADGE[app.status]}`}>
                            {app.status}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-[#52555E]">{app.roleTitle} &middot; {app.phone}</p>
                      </div>
                    ))}
                    {applications.length === 0 && <p className="py-6 text-center text-sm text-[#6B6F79]">No applications yet.</p>}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ENQUIRIES */}
          {tab === 'enquiries' && (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B6F79]" />
                    <input
                      type="search"
                      placeholder="Search name, phone, service..."
                      value={eqSearch}
                      onChange={(e) => setEqSearch(e.target.value)}
                      className="form-field py-2 pl-9 text-sm"
                    />
                  </div>
                  <select
                    value={eqStatus}
                    onChange={(e) => setEqStatus(e.target.value as 'all' | QuoteEnquiryRecord['status'])}
                    className="form-field w-auto py-2 text-sm"
                  >
                    <option value="all">All statuses</option>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      'klyvanta-enquiries.csv',
                      ['ID', 'Name', 'Mobile', 'Email', 'Service', 'Description', 'Status', 'Date'],
                      filteredEnquiries.map((e) => [
                        String(e.id),
                        e.fullName,
                        e.phone,
                        e.email ?? '',
                        e.serviceRequired,
                        e.message,
                        e.status,
                        e.createdAt,
                      ]),
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8D8D2] px-4 py-2 text-xs font-semibold text-[#181A1F] hover:bg-[#F2F1EC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>

              {filteredEnquiries.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E5E0] bg-white p-10 text-center text-sm text-[#6B6F79]">
                  No matching enquiries found.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredEnquiries.map((eq) => {
                    const waDigits = eq.phone.replace(/\D/g, '');
                    const waTo = waDigits.length === 10 ? `91${waDigits}` : waDigits;
                    return (
                      <article key={eq.id} className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-display text-lg font-bold text-[#181A1F]">{eq.fullName}</h3>
                              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${ENQUIRY_BADGE[eq.status]}`}>
                                {eq.status}
                              </span>
                              <span className="rounded-full bg-[#EBF2F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4D6B]">
                                {eq.serviceRequired}
                              </span>
                            </div>
                            <p className="text-sm text-[#52555E]">
                              <strong className="text-[#181A1F]">{eq.phone}</strong>
                              {eq.email ? ` · ${eq.email}` : ''} &middot;{' '}
                              <span className="text-xs text-[#6B6F79]">
                                {new Date(eq.createdAt).toLocaleString()}
                              </span>
                            </p>
                            <p className="max-w-3xl text-sm leading-relaxed text-[#33363E]">{eq.message}</p>
                            <p className="text-[11px] text-[#6B6F79]">
                              Email alert: {eq.emailStatus ?? 'not_configured'} &middot; WhatsApp alert: {eq.whatsappStatus ?? 'not_configured'}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                            <select
                              value={eq.status}
                              onChange={(e) =>
                                handleEnquiryStatus(eq.id, e.target.value as QuoteEnquiryRecord['status'])
                              }
                              className="rounded-lg border border-[#D8D8D2] bg-[#FAFAF8] px-3 py-1.5 text-xs font-semibold text-[#181A1F]"
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="quoted">Quoted</option>
                              <option value="closed">Closed</option>
                            </select>

                            <div className="flex flex-wrap gap-1.5">
                              <a
                                href={`tel:${eq.phone}`}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#D8D8D2] px-2.5 py-1.5 text-xs font-medium hover:bg-[#F2F1EC]"
                              >
                                <Phone className="h-3.5 w-3.5" /> Call
                              </a>
                              <a
                                href={`https://wa.me/${waTo}?text=${encodeURIComponent(`Hi ${eq.fullName}, regarding your ${eq.serviceRequired} enquiry with Klyvanta Solution Pvt Ltd:`)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 rounded-lg bg-[#1E8E3E] px-2.5 py-1.5 text-xs font-medium text-white hover:bg-[#177030]"
                              >
                                <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                              </a>
                              {eq.email && (
                                <a
                                  href={`mailto:${eq.email}?subject=${encodeURIComponent(`Regarding your ${eq.serviceRequired} enquiry`)}`}
                                  className="inline-flex items-center gap-1 rounded-lg border border-[#D8D8D2] px-2.5 py-1.5 text-xs font-medium hover:bg-[#F2F1EC]"
                                >
                                  <Mail className="h-3.5 w-3.5" /> Email
                                </a>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDeleteEnquiry(eq.id)}
                                aria-label="Delete enquiry"
                                className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: APPLICATIONS */}
          {tab === 'applications' && (
            <div className="space-y-4">
              <div className="flex flex-col gap-3 rounded-2xl border border-[#E5E5E0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-wrap items-center gap-3">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B6F79]" />
                    <input
                      type="search"
                      placeholder="Search candidate, role, email..."
                      value={appSearch}
                      onChange={(e) => setAppSearch(e.target.value)}
                      className="form-field py-2 pl-9 text-sm"
                    />
                  </div>
                  <select
                    value={appStatus}
                    onChange={(e) => setAppStatus(e.target.value as 'all' | CareerApplicationRecord['status'])}
                    className="form-field w-auto py-2 text-sm"
                  >
                    <option value="all">All statuses</option>
                    <option value="received">Received</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="interviewing">Interviewing</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(
                      'klyvanta-applications.csv',
                      ['ID', 'Candidate', 'Mobile', 'Email', 'Position', 'Resume URL', 'Summary', 'Status', 'Date'],
                      filteredApps.map((a) => [
                        String(a.id),
                        a.applicantName,
                        a.phone,
                        a.email,
                        a.roleTitle,
                        a.resumeUrl ?? '',
                        a.experienceSummary,
                        a.status,
                        a.createdAt,
                      ]),
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8D8D2] px-4 py-2 text-xs font-semibold text-[#181A1F] hover:bg-[#F2F1EC]"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export CSV
                </button>
              </div>

              {filteredApps.length === 0 ? (
                <div className="rounded-2xl border border-[#E5E5E0] bg-white p-10 text-center text-sm text-[#6B6F79]">
                  No matching job applications found.
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredApps.map((app) => (
                    <article key={app.id} className="rounded-2xl border border-[#E5E5E0] bg-white p-5">
                      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-lg font-bold text-[#181A1F]">{app.applicantName}</h3>
                            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${APP_BADGE[app.status]}`}>
                              {app.status}
                            </span>
                            <span className="rounded-full bg-[#EBF2F7] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4D6B]">
                              {app.roleTitle}
                            </span>
                          </div>
                          <p className="text-sm text-[#52555E]">
                            <strong className="text-[#181A1F]">{app.phone}</strong> &middot; {app.email} &middot;{' '}
                            <span className="text-xs text-[#6B6F79]">
                              {new Date(app.createdAt).toLocaleString()}
                            </span>
                          </p>
                          {app.experienceSummary && (
                            <p className="max-w-3xl text-sm text-[#33363E]">{app.experienceSummary}</p>
                          )}
                          {isSafeUrl(app.resumeUrl) && (
                            <a
                              href={app.resumeUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-[#EBF2F7] px-3 py-1.5 text-xs font-semibold text-[#1E4D6B] hover:bg-[#DCE8F2]"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              View Resume / CV
                            </a>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-end">
                          <select
                            value={app.status}
                            onChange={(e) =>
                              handleAppStatus(app.id, e.target.value as CareerApplicationRecord['status'])
                            }
                            className="rounded-lg border border-[#D8D8D2] bg-[#FAFAF8] px-3 py-1.5 text-xs font-semibold text-[#181A1F]"
                          >
                            <option value="received">Received</option>
                            <option value="shortlisted">Shortlisted</option>
                            <option value="interviewing">Interviewing</option>
                            <option value="closed">Closed</option>
                          </select>
                          <div className="flex gap-1.5">
                            <a
                              href={`tel:${app.phone}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#D8D8D2] px-2.5 py-1.5 text-xs font-medium hover:bg-[#F2F1EC]"
                            >
                              <Phone className="h-3.5 w-3.5" /> Call
                            </a>
                            <a
                              href={`mailto:${app.email}?subject=${encodeURIComponent(`Your application for ${app.roleTitle}`)}`}
                              className="inline-flex items-center gap-1 rounded-lg border border-[#D8D8D2] px-2.5 py-1.5 text-xs font-medium hover:bg-[#F2F1EC]"
                            >
                              <Mail className="h-3.5 w-3.5" /> Email
                            </a>
                            <button
                              type="button"
                              onClick={() => handleDeleteApp(app.id)}
                              aria-label="Delete application"
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-2.5 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: WEBSITE CONTENT (CMS) */}
          {tab === 'content' && (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['company', 'Company & Contact'],
                    ['services', 'Services'],
                    ['jobs', 'Job Openings'],
                    ['faqs', 'FAQs'],
                    ['testimonials', 'Reviews'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setCmsTab(id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      cmsTab === id
                        ? 'bg-[#181A1F] text-white'
                        : 'border border-[#D8D8D2] bg-white text-[#52555E] hover:text-[#181A1F]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              {cmsTab === 'company' && (
                <div className="space-y-4 rounded-2xl border border-[#E5E5E0] bg-white p-6">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Company Name</label>
                      <input
                        className="form-field"
                        value={companyDraft.name}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Notification / Contact Email</label>
                      <input
                        className="form-field"
                        value={companyDraft.email}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Working Hours</label>
                      <input
                        className="form-field"
                        value={companyDraft.workingHours}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, workingHours: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">Motto</label>
                      <input
                        className="form-field"
                        value={companyDraft.motto}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, motto: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">CIN (Corporate Identity Number)</label>
                      <input
                        className="form-field font-mono text-sm"
                        placeholder="e.g. U43229HR2026PTC152825"
                        value={companyDraft.cin ?? ''}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, cin: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">GSTIN (GST Number)</label>
                      <input
                        className="form-field font-mono text-sm"
                        placeholder="e.g. 06AANCK4103G1ZR"
                        value={companyDraft.gstin ?? ''}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, gstin: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">PAN (Permanent Account Number)</label>
                      <input
                        className="form-field font-mono text-sm"
                        placeholder="e.g. AANCK4103G"
                        value={companyDraft.pan ?? ''}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, pan: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold">TAN (Tax Deduction Account Number)</label>
                      <input
                        className="form-field font-mono text-sm"
                        placeholder="e.g. RTKK14957F"
                        value={companyDraft.tan ?? ''}
                        onChange={(e) => setCompanyDraft({ ...companyDraft, tan: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Hero Headline</label>
                    <input
                      className="form-field"
                      value={companyDraft.heroHeading}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, heroHeading: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Hero Subheading</label>
                    <textarea
                      rows={2}
                      className="form-field"
                      value={companyDraft.heroSubheading}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, heroSubheading: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Registered Office Address</label>
                    <textarea
                      rows={2}
                      className="form-field"
                      value={companyDraft.address}
                      onChange={(e) => setCompanyDraft({ ...companyDraft, address: e.target.value })}
                    />
                  </div>
                  <button
                    type="button"
                    disabled={savingCms}
                    onClick={() => handleSaveCms('company', companyDraft, 'Company & Contact details')}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C83C16] disabled:opacity-65"
                  >
                    <Save className="h-4 w-4" /> Save &amp; Publish
                  </button>
                </div>
              )}

              {cmsTab === 'services' && (
                <div className="space-y-4">
                  {servicesDraft.map((svc, idx) => (
                    <div key={`${svc.slug}-${idx}`} className="rounded-2xl border border-[#E5E5E0] bg-white p-5 space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1E4D6B]">Service #{idx + 1}</span>
                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => {
                              const next = [...servicesDraft];
                              [next[idx - 1], next[idx]] = [next[idx], next[idx - 1]];
                              setServicesDraft(next);
                            }}
                            className="rounded-lg border border-[#D8D8D2] p-1.5 disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === servicesDraft.length - 1}
                            onClick={() => {
                              const next = [...servicesDraft];
                              [next[idx], next[idx + 1]] = [next[idx + 1], next[idx]];
                              setServicesDraft(next);
                            }}
                            className="rounded-lg border border-[#D8D8D2] p-1.5 disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setServicesDraft(servicesDraft.filter((_, i) => i !== idx))}
                            className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Title"
                          value={svc.title}
                          onChange={(e) => {
                            const next = [...servicesDraft];
                            next[idx] = { ...svc, title: e.target.value };
                            setServicesDraft(next);
                          }}
                        />
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Category"
                          value={svc.category}
                          onChange={(e) => {
                            const next = [...servicesDraft];
                            next[idx] = { ...svc, category: e.target.value };
                            setServicesDraft(next);
                          }}
                        />
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Image URL"
                          value={svc.imageUrl ?? ''}
                          onChange={(e) => {
                            const next = [...servicesDraft];
                            next[idx] = { ...svc, imageUrl: e.target.value || null };
                            setServicesDraft(next);
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className="form-field py-2 text-sm"
                        placeholder="Short description"
                        value={svc.shortDescription}
                        onChange={(e) => {
                          const next = [...servicesDraft];
                          next[idx] = { ...svc, shortDescription: e.target.value };
                          setServicesDraft(next);
                        }}
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setServicesDraft([
                          ...servicesDraft,
                          {
                            slug: `service-${Date.now()}`,
                            title: 'New Service',
                            category: 'Cooling & Heating',
                            shortDescription: 'Describe this service.',
                            iconName: 'Snowflake',
                            imageUrl: null,
                            featuredOnHome: false,
                            inquiryOption: 'Other',
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#181A1F] bg-white px-5 py-2.5 text-sm font-semibold"
                    >
                      <Plus className="h-4 w-4" /> Add Service
                    </button>
                    <button
                      type="button"
                      disabled={savingCms}
                      onClick={() => handleSaveCms('services', servicesDraft, 'Services')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C83C16]"
                    >
                      <Save className="h-4 w-4" /> Save All Services
                    </button>
                  </div>
                </div>
              )}

              {cmsTab === 'jobs' && (
                <div className="space-y-4">
                  {jobsDraft.map((job, idx) => (
                    <div key={`${job.slug}-${idx}`} className="rounded-2xl border border-[#E5E5E0] bg-white p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1E4D6B]">Opening #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => setJobsDraft(jobsDraft.filter((_, i) => i !== idx))}
                          className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Job Title"
                          value={job.title}
                          onChange={(e) => {
                            const next = [...jobsDraft];
                            next[idx] = { ...job, title: e.target.value };
                            setJobsDraft(next);
                          }}
                        />
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Department"
                          value={job.department}
                          onChange={(e) => {
                            const next = [...jobsDraft];
                            next[idx] = { ...job, department: e.target.value };
                            setJobsDraft(next);
                          }}
                        />
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Location"
                          value={job.location}
                          onChange={(e) => {
                            const next = [...jobsDraft];
                            next[idx] = { ...job, location: e.target.value };
                            setJobsDraft(next);
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className="form-field py-2 text-sm"
                        placeholder="Eligibility (one point per line)"
                        value={job.eligibility.join('\n')}
                        onChange={(e) => {
                          const next = [...jobsDraft];
                          next[idx] = { ...job, eligibility: e.target.value.split('\n').filter(Boolean) };
                          setJobsDraft(next);
                        }}
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setJobsDraft([
                          ...jobsDraft,
                          {
                            slug: `job-${Date.now()}`,
                            title: 'New Position',
                            department: 'Engineering',
                            location: 'Faridabad, Haryana',
                            iconName: 'Wrench',
                            eligibilityHeading: 'Eligibility & Qualifications',
                            eligibility: ['Relevant experience preferred.'],
                            skills: ['Strong technical & teamwork skills.'],
                            experienceNote: null,
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#181A1F] bg-white px-5 py-2.5 text-sm font-semibold"
                    >
                      <Plus className="h-4 w-4" /> Add Job Opening
                    </button>
                    <button
                      type="button"
                      disabled={savingCms}
                      onClick={() => handleSaveCms('jobOpenings', jobsDraft, 'Job Openings')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C83C16]"
                    >
                      <Save className="h-4 w-4" /> Save All Jobs
                    </button>
                  </div>
                </div>
              )}

              {cmsTab === 'faqs' && (
                <div className="space-y-4">
                  {faqsDraft.map((faq, idx) => (
                    <div key={`${faq.slug}-${idx}`} className="rounded-2xl border border-[#E5E5E0] bg-white p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1E4D6B]">FAQ #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => setFaqsDraft(faqsDraft.filter((_, i) => i !== idx))}
                          className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <input
                        className="form-field py-2 text-sm"
                        placeholder="Question"
                        value={faq.question}
                        onChange={(e) => {
                          const next = [...faqsDraft];
                          next[idx] = { ...faq, question: e.target.value };
                          setFaqsDraft(next);
                        }}
                      />
                      <textarea
                        rows={2}
                        className="form-field py-2 text-sm"
                        placeholder="Answer"
                        value={faq.answer}
                        onChange={(e) => {
                          const next = [...faqsDraft];
                          next[idx] = { ...faq, answer: e.target.value };
                          setFaqsDraft(next);
                        }}
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setFaqsDraft([
                          ...faqsDraft,
                          { slug: `faq-${Date.now()}`, question: 'New question?', answer: 'Answer here.' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#181A1F] bg-white px-5 py-2.5 text-sm font-semibold"
                    >
                      <Plus className="h-4 w-4" /> Add FAQ
                    </button>
                    <button
                      type="button"
                      disabled={savingCms}
                      onClick={() => handleSaveCms('faqs', faqsDraft, 'FAQs')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C83C16]"
                    >
                      <Save className="h-4 w-4" /> Save All FAQs
                    </button>
                  </div>
                </div>
              )}

              {cmsTab === 'testimonials' && (
                <div className="space-y-4">
                  {reviewsDraft.map((t, idx) => (
                    <div key={`${t.slug}-${idx}`} className="rounded-2xl border border-[#E5E5E0] bg-white p-5 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#1E4D6B]">Review #{idx + 1}</span>
                        <button
                          type="button"
                          onClick={() => setReviewsDraft(reviewsDraft.filter((_, i) => i !== idx))}
                          className="rounded-lg border border-red-200 p-1.5 text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="Customer Name"
                          value={t.clientName}
                          onChange={(e) => {
                            const next = [...reviewsDraft];
                            next[idx] = { ...t, clientName: e.target.value };
                            setReviewsDraft(next);
                          }}
                        />
                        <input
                          className="form-field py-2 text-sm"
                          placeholder="City / Location"
                          value={t.location}
                          onChange={(e) => {
                            const next = [...reviewsDraft];
                            next[idx] = { ...t, location: e.target.value };
                            setReviewsDraft(next);
                          }}
                        />
                      </div>
                      <textarea
                        rows={2}
                        className="form-field py-2 text-sm"
                        placeholder="Review Quote"
                        value={t.quote}
                        onChange={(e) => {
                          const next = [...reviewsDraft];
                          next[idx] = { ...t, quote: e.target.value };
                          setReviewsDraft(next);
                        }}
                      />
                    </div>
                  ))}
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        setReviewsDraft([
                          ...reviewsDraft,
                          {
                            slug: `review-${Date.now()}`,
                            clientName: 'Customer Name',
                            location: 'Faridabad, Haryana',
                            quote: 'Great service.',
                            avatarUrl: '/images/testimonials/customer-faridabad.png',
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#181A1F] bg-white px-5 py-2.5 text-sm font-semibold"
                    >
                      <Plus className="h-4 w-4" /> Add Review
                    </button>
                    <button
                      type="button"
                      disabled={savingCms}
                      onClick={() => handleSaveCms('testimonials', reviewsDraft, 'Reviews')}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#E5481E] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#C83C16]"
                    >
                      <Save className="h-4 w-4" /> Save All Reviews
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5: SETTINGS & INTEGRATIONS */}
          {tab === 'settings' && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#181A1F]">Notification Status</h2>
                <p className="text-sm text-[#52555E]">
                  <strong>Database:</strong>{' '}
                  {health?.db.connected ? `Connected (${health.db.database})` : 'Offline'}
                </p>
                <p className="text-sm text-[#52555E]">
                  <strong>Company Email:</strong> {health?.notificationEmail ?? 'klyvantasolutionpvtltd@gmail.com'}
                </p>
                <p className="text-sm text-[#52555E]">
                  <strong>Automatic Email Alerts (Resend):</strong>{' '}
                  <span className={health?.emailNotificationsConfigured ? 'font-semibold text-emerald-700' : 'text-amber-700'}>
                    {health?.emailNotificationsConfigured ? 'Active' : 'Not configured yet (set RESEND_API_KEY + NOTIFICATION_FROM)'}
                  </span>
                </p>
                <p className="text-sm text-[#52555E]">
                  <strong>Automatic WhatsApp Alerts (Cloud API):</strong>{' '}
                  <span className={health?.whatsappNotificationsConfigured ? 'font-semibold text-emerald-700' : 'text-amber-700'}>
                    {health?.whatsappNotificationsConfigured ? 'Active' : '1-tap manual WhatsApp link active (set WHATSAPP_TOKEN for push alerts)'}
                  </span>
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E5E0] bg-white p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#181A1F]">Group Website Link</h2>
                <p className="text-sm text-[#52555E]">
                  Connected to associate consultancy <strong>Klyvanta Consultancy</strong> for Taxation, Legal &amp; Compliance services.
                </p>
                <a
                  href="https://klyvantaconsultancy.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1D35] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#193A6E]"
                >
                  Open klyvantaconsultancy.com
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

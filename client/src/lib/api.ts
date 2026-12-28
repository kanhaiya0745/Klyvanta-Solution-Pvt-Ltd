import type {
  CareerApplicationRecord,
  HealthResponse,
  QuoteEnquiryRecord,
  SiteDataPayload,
  WeatherReading,
} from '../types/site';

const API_BASE = '/api';

export class ApiError extends Error {
  status: number;
  code?: string;
  fieldErrors?: Record<string, string[] | undefined>;

  constructor(
    status: number,
    message: string,
    code?: string,
    fieldErrors?: Record<string, string[] | undefined>,
  ) {
    super(message);
    this.status = status;
    this.code = code;
    this.fieldErrors = fieldErrors;
  }
}

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(
      res.status,
      (data as { error?: string }).error ?? `Request failed (${res.status})`,
      (data as { code?: string }).code,
      (data as { fieldErrors?: Record<string, string[] | undefined> }).fieldErrors,
    );
  }
  return data as T;
}

export async function fetchSiteData(): Promise<SiteDataPayload> {
  const res = await fetch(`${API_BASE}/site-data`, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow<SiteDataPayload>(res);
}

export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(`${API_BASE}/health`, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow<HealthResponse>(res);
}

export async function fetchCurrentWeather(lat: number, lon: number): Promise<WeatherReading> {
  const res = await fetch(
    `${API_BASE}/weather/current?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}`,
    { headers: { Accept: 'application/json' } },
  );
  return parseJsonOrThrow<WeatherReading>(res);
}

export interface SubmitEnquiryInput {
  fullName: string;
  phone: string;
  email?: string;
  serviceRequired: string;
  message: string;
  sourcePage?: string;
  website?: string;
}

export interface SubmitEnquiryResponse {
  id: number;
  message: string;
  emailStatus?: string;
  whatsappStatus?: string;
  whatsappShareUrl?: string;
}

export async function submitQuoteEnquiry(
  payload: SubmitEnquiryInput,
): Promise<SubmitEnquiryResponse> {
  const res = await fetch(`${API_BASE}/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<SubmitEnquiryResponse>(res);
}

export interface SubmitApplicationInput {
  jobSlug?: string;
  roleTitle: string;
  applicantName: string;
  phone: string;
  email: string;
  resumeUrl: string;
  experienceSummary?: string;
  website?: string;
}

export interface SubmitApplicationResponse {
  id: number;
  message: string;
  emailStatus?: string;
  whatsappShareUrl?: string;
}

export async function submitCareerApplication(
  payload: SubmitApplicationInput,
): Promise<SubmitApplicationResponse> {
  const res = await fetch(`${API_BASE}/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow<SubmitApplicationResponse>(res);
}

function authHeaders(token?: string): Record<string, string> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (token?.trim()) {
    headers.Authorization = `Bearer ${token.trim()}`;
  }
  return headers;
}

export async function adminLogin(
  email: string,
  password: string,
): Promise<{ token: string; email: string; expiresInSeconds: number }> {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return parseJsonOrThrow<{ token: string; email: string; expiresInSeconds: number }>(res);
}

export async function checkAdminSession(token: string): Promise<{ authenticated: boolean; email: string }> {
  const res = await fetch(`${API_BASE}/admin/me`, {
    headers: authHeaders(token),
  });
  return parseJsonOrThrow<{ authenticated: boolean; email: string }>(res);
}

export async function saveCmsSection(
  sectionKey: string,
  value: unknown,
  token: string,
): Promise<{ ok: boolean; key: string }> {
  const res = await fetch(`${API_BASE}/admin/content/${encodeURIComponent(sectionKey)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify({ value }),
  });
  return parseJsonOrThrow<{ ok: boolean; key: string }>(res);
}

export async function fetchEnquiries(token: string, status?: string): Promise<QuoteEnquiryRecord[]> {
  const query = status ? `?status=${encodeURIComponent(status)}` : '';
  const res = await fetch(`${API_BASE}/enquiries${query}`, {
    headers: authHeaders(token),
  });
  const data = await parseJsonOrThrow<{ enquiries: QuoteEnquiryRecord[] }>(res);
  return data.enquiries;
}

export async function updateEnquiryStatus(
  id: number,
  status: QuoteEnquiryRecord['status'],
  token: string,
): Promise<void> {
  const res = await fetch(`${API_BASE}/enquiries/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify({ status }),
  });
  await parseJsonOrThrow(res);
}

export async function deleteEnquiry(id: number, token: string): Promise<void> {
  const res = await fetch(`${API_BASE}/enquiries/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  await parseJsonOrThrow(res);
}

export async function fetchApplications(token: string): Promise<CareerApplicationRecord[]> {
  const res = await fetch(`${API_BASE}/applications`, {
    headers: authHeaders(token),
  });
  const data = await parseJsonOrThrow<{ applications: CareerApplicationRecord[] }>(res);
  return data.applications;
}

export async function updateApplicationStatus(
  id: number,
  status: CareerApplicationRecord['status'],
  token: string,
): Promise<void> {
  const res = await fetch(`${API_BASE}/applications/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...authHeaders(token) },
    body: JSON.stringify({ status }),
  });
  await parseJsonOrThrow(res);
}

export async function deleteApplication(id: number, token: string): Promise<void> {
  const res = await fetch(`${API_BASE}/applications/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
  await parseJsonOrThrow(res);
}

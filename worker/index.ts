import {
  CANONICAL_SITE_DATA,
  type SiteDataPayload,
} from '../server/src/data/seedData';

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  run(): Promise<{ meta?: { last_row_id?: number; changes?: number } }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  DB?: D1Database;
  ADMIN_EMAIL?: string;
  ADMIN_PASSWORD?: string;
  ADMIN_TOKEN?: string;
  JWT_SECRET?: string;
  RESEND_API_KEY?: string;
  NOTIFICATION_FROM?: string;
  NOTIFICATION_EMAIL?: string;
  WHATSAPP_TOKEN?: string;
  WHATSAPP_PHONE_NUMBER_ID?: string;
  WHATSAPP_NOTIFY_TO?: string;
}

const INDIAN_PHONE_RE = /^(?:\+91[\s-]?)?[6-9][0-9]{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ENQUIRY_STATUS = new Set(['new', 'contacted', 'quoted', 'closed']);
const ALLOWED_APP_STATUS = new Set(['received', 'shortlisted', 'interviewing', 'closed']);
const EDITABLE_CMS_KEYS = new Set([
  'company',
  'services',
  'amcPlans',
  'footerServices',
  'jobOpenings',
  'faqs',
  'testimonials',
  'stats',
  'pillars',
  'quoteServiceOptions',
]);

const DEFAULT_COMPANY_EMAIL = 'klyvantasolutionpvtltd@gmail.com';
const DEFAULT_WHATSAPP_NUMBER = '918882527986';

const WMO_CODES: Record<number, string> = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Foggy',
  48: 'Hazy fog',
  51: 'Light drizzle',
  53: 'Drizzle',
  55: 'Heavy drizzle',
  61: 'Light rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  71: 'Light snow',
  80: 'Rain showers',
  95: 'Thunderstorm',
};

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function base64UrlEncode(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlDecode(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function signSessionToken(email: string, secret: string): Promise<string> {
  const header = base64UrlEncode(new TextEncoder().encode(JSON.stringify({ alg: 'HS256', typ: 'JWT' })));
  const exp = Math.floor(Date.now() / 1000) + 60 * 60 * 24; // 24 hours
  const payload = base64UrlEncode(
    new TextEncoder().encode(JSON.stringify({ sub: email, role: 'admin', exp })),
  );
  const signingInput = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(signingInput));
  return `${signingInput}.${base64UrlEncode(new Uint8Array(sig))}`;
}

async function verifySessionToken(token: string, secret: string): Promise<{ sub: string } | null> {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, payload, sig] = parts;
  try {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify'],
    );
    const valid = await crypto.subtle.verify(
      'HMAC',
      key,
      base64UrlDecode(sig),
      new TextEncoder().encode(`${header}.${payload}`),
    );
    if (!valid) return null;
    const data = JSON.parse(new TextDecoder().decode(base64UrlDecode(payload))) as {
      sub?: string;
      exp?: number;
    };
    if (!data.exp || data.exp < Math.floor(Date.now() / 1000) || !data.sub) return null;
    return { sub: data.sub };
  } catch {
    return null;
  }
}

function getSessionSecret(env: Env): string {
  return (env.JWT_SECRET ?? env.ADMIN_TOKEN ?? env.ADMIN_PASSWORD ?? '').trim();
}

function isAdminConfigured(env: Env): boolean {
  return Boolean((env.ADMIN_PASSWORD ?? '').trim() || (env.ADMIN_TOKEN ?? '').trim());
}

async function requireAdmin(request: Request, env: Env): Promise<{ email: string } | Response> {
  if (!isAdminConfigured(env)) {
    return json(
      {
        error:
          'Admin password is not configured yet on the server. Set ADMIN_PASSWORD as a Cloudflare Worker secret to unlock the Admin Panel.',
        code: 'ADMIN_NOT_CONFIGURED',
      },
      503,
    );
  }

  const header = request.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    return json({ error: 'Please sign in to access the Admin Panel.', code: 'ADMIN_AUTH_REQUIRED' }, 401);
  }

  const staticToken = (env.ADMIN_TOKEN ?? '').trim();
  if (staticToken && timingSafeEqual(staticToken, token)) {
    return { email: (env.ADMIN_EMAIL ?? DEFAULT_COMPANY_EMAIL).trim() };
  }

  const secret = getSessionSecret(env);
  if (secret) {
    const verified = await verifySessionToken(token, secret);
    if (verified) return { email: verified.sub };
  }

  return json({ error: 'Your session is invalid or expired. Please sign in again.', code: 'ADMIN_AUTH_INVALID' }, 403);
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;
    return body as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function loadSiteData(env: Env): Promise<SiteDataPayload> {
  const merged: SiteDataPayload = {
    source: env.DB ? 'd1' : 'snapshot',
    ...structuredClone(CANONICAL_SITE_DATA),
  };

  if (!env.DB) return merged;

  try {
    const { results } = await env.DB.prepare('SELECT key, value_json FROM site_content').all<{
      key: string;
      value_json: string;
    }>();
    if (results && results.length > 0) {
      for (const row of results) {
        if (!EDITABLE_CMS_KEYS.has(row.key)) continue;
        try {
          const parsed = JSON.parse(row.value_json);
          if (row.key === 'company' && parsed && typeof parsed === 'object') {
            merged.company = { ...merged.company, ...parsed };
          } else {
            (merged as unknown as Record<string, unknown>)[row.key] = parsed;
          }
        } catch {
          // ignore malformed CMS row and keep canonical value
        }
      }
    }
  } catch {
    // if site_content table isn't ready yet, serve canonical snapshot gracefully
  }
  return merged;
}

async function sendEmailNotification(
  env: Env,
  params: { subject: string; text: string; html: string; replyTo?: string },
): Promise<'sent' | 'not_configured' | 'failed'> {
  const apiKey = (env.RESEND_API_KEY ?? '').trim();
  const from = (env.NOTIFICATION_FROM ?? '').trim();
  const to = (env.NOTIFICATION_EMAIL ?? DEFAULT_COMPANY_EMAIL).trim();
  if (!apiKey || !from || !to) {
    return 'not_configured';
  }
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [to],
        subject: params.subject,
        text: params.text,
        html: params.html,
        ...(params.replyTo ? { reply_to: params.replyTo } : {}),
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text().catch(() => '');
      console.error(JSON.stringify({ event: 'email_send_failed', status: resp.status, body: errText }));
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error(JSON.stringify({ event: 'email_send_error', error: String(err) }));
    return 'failed';
  }
}

async function sendWhatsAppCloudAlert(
  env: Env,
  messageBody: string,
): Promise<'sent' | 'not_configured' | 'failed'> {
  const token = (env.WHATSAPP_TOKEN ?? '').trim();
  const phoneId = (env.WHATSAPP_PHONE_NUMBER_ID ?? '').trim();
  const recipient = (env.WHATSAPP_NOTIFY_TO ?? '').replace(/\D/g, '');
  if (!token || !phoneId || !recipient) {
    return 'not_configured';
  }
  try {
    const resp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(phoneId)}/messages`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: recipient,
        type: 'text',
        text: { body: messageBody },
      }),
    });
    if (!resp.ok) {
      console.error(JSON.stringify({ event: 'whatsapp_send_failed', status: resp.status }));
      return 'failed';
    }
    return 'sent';
  } catch (err) {
    console.error(JSON.stringify({ event: 'whatsapp_send_error', error: String(err) }));
    return 'failed';
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const { pathname } = url;

    if (!pathname.startsWith('/api/')) {
      return env.ASSETS.fetch(request);
    }

    // GET /api/health
    if (pathname === '/api/health' && request.method === 'GET') {
      let connected = false;
      let dbError: string | undefined;
      if (env.DB) {
        try {
          await env.DB.prepare('SELECT 1 AS ok').first();
          connected = true;
        } catch (err) {
          dbError = err instanceof Error ? err.message : 'Unable to reach D1 database';
        }
      } else {
        dbError = 'D1 database binding (DB) not configured';
      }

      return json({
        status: 'ok',
        service: 'klyvanta-hvac-edge',
        adminAuthEnabled: isAdminConfigured(env),
        emailNotificationsConfigured: Boolean((env.RESEND_API_KEY ?? '').trim() && (env.NOTIFICATION_FROM ?? '').trim()),
        whatsappNotificationsConfigured: Boolean(
          (env.WHATSAPP_TOKEN ?? '').trim() &&
            (env.WHATSAPP_PHONE_NUMBER_ID ?? '').trim() &&
            (env.WHATSAPP_NOTIFY_TO ?? '').trim(),
        ),
        notificationEmail: (env.NOTIFICATION_EMAIL ?? DEFAULT_COMPANY_EMAIL).trim(),
        db: {
          connected,
          database: 'klyvanta-hvac-db (D1)',
          host: 'cloudflare-d1',
          port: 0,
          ...(dbError ? { error: dbError } : {}),
        },
      });
    }

    // POST /api/admin/login
    if (pathname === '/api/admin/login' && request.method === 'POST') {
      if (!isAdminConfigured(env)) {
        return json(
          {
            error:
              'Admin password is not configured yet on Cloudflare. Run `npx wrangler secret put ADMIN_PASSWORD --name klyvanta-solution-hvac` to set your admin password.',
            code: 'ADMIN_NOT_CONFIGURED',
          },
          503,
        );
      }
      const body = await readJson(request);
      if (!body) return json({ error: 'Invalid JSON body.' }, 400);

      const email = String(body.email ?? '').trim().toLowerCase();
      const password = String(body.password ?? '');
      const expectedEmail = (env.ADMIN_EMAIL ?? DEFAULT_COMPANY_EMAIL).trim().toLowerCase();
      const expectedPassword = (env.ADMIN_PASSWORD ?? '').trim();
      const expectedToken = (env.ADMIN_TOKEN ?? '').trim();

      const emailMatches = !email || email === expectedEmail;
      const passwordMatches =
        (Boolean(expectedPassword) && timingSafeEqual(password, expectedPassword)) ||
        (Boolean(expectedToken) && timingSafeEqual(password, expectedToken));

      if (!emailMatches || !passwordMatches) {
        return json({ error: 'Invalid email or password.' }, 401);
      }

      const secret = getSessionSecret(env);
      const token = await signSessionToken(expectedEmail, secret);
      return json({ token, email: expectedEmail, expiresInSeconds: 86400 });
    }

    // GET /api/admin/me
    if (pathname === '/api/admin/me' && request.method === 'GET') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      return json({ authenticated: true, email: auth.email });
    }

    // PUT /api/admin/content/:key (CMS write)
    const cmsMatch = pathname.match(/^\/api\/admin\/content\/([a-zA-Z]+)$/);
    if (cmsMatch && request.method === 'PUT') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const key = cmsMatch[1];
      if (!EDITABLE_CMS_KEYS.has(key)) {
        return json({ error: `Unknown content section "${key}".` }, 400);
      }
      const body = await readJson(request);
      if (!body || body.value === undefined) {
        return json({ error: 'Missing `value` in request body.' }, 400);
      }
      const serialized = JSON.stringify(body.value);
      if (serialized.length > 200_000) {
        return json({ error: 'Content payload too large.' }, 400);
      }

      await env.DB.prepare(
        `INSERT INTO site_content (key, value_json, updated_at)
         VALUES (?, ?, datetime('now'))
         ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = datetime('now')`,
      )
        .bind(key, serialized)
        .run();

      return json({ ok: true, key, updatedBy: auth.email });
    }

    // Read-only / CMS-backed public endpoints
    if (pathname === '/api/site-data' && request.method === 'GET') {
      return json(await loadSiteData(env));
    }
    if (pathname === '/api/services' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({
        source: d.source,
        services: d.services,
        footerServices: d.footerServices,
        amcPlans: d.amcPlans,
      });
    }
    if (pathname === '/api/directors' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({ source: d.source, directors: d.directors });
    }
    if (pathname === '/api/testimonials' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({ source: d.source, testimonials: d.testimonials });
    }
    if (pathname === '/api/faqs' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({ source: d.source, faqs: d.faqs });
    }
    if (pathname === '/api/careers' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({
        source: d.source,
        jobOpenings: d.jobOpenings,
        careerBenefits: d.careerBenefits,
        careerEmailSubjects: d.careerEmailSubjects,
      });
    }
    if (pathname === '/api/projects' && request.method === 'GET') {
      const d = await loadSiteData(env);
      return json({
        source: d.source,
        spacesServed: d.spacesServed,
        testimonials: d.testimonials,
      });
    }

    // GET /api/weather/current
    if (pathname === '/api/weather/current' && request.method === 'GET') {
      const lat = Number(url.searchParams.get('lat'));
      const lon = Number(url.searchParams.get('lon'));
      if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
        return json({ error: 'Valid lat and lon query parameters are required.' }, 400);
      }
      try {
        const apiUrl = `https://api.open-meteo.com/v1/forecast?latitude=${encodeURIComponent(
          lat.toFixed(4),
        )}&longitude=${encodeURIComponent(
          lon.toFixed(4),
        )}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
        const resp = await fetch(apiUrl);
        if (!resp.ok) return json({ error: 'Weather provider unavailable.' }, 502);
        const payload = (await resp.json()) as {
          current?: {
            temperature_2m?: number;
            relative_humidity_2m?: number;
            wind_speed_10m?: number;
            weather_code?: number;
          };
        };
        const current = payload.current;
        if (!current || typeof current.temperature_2m !== 'number') {
          return json({ error: 'Unexpected weather response.' }, 502);
        }
        return json({
          temperature: Math.round(current.temperature_2m),
          humidity:
            typeof current.relative_humidity_2m === 'number'
              ? Math.round(current.relative_humidity_2m)
              : null,
          windSpeedKmh:
            typeof current.wind_speed_10m === 'number' ? Math.round(current.wind_speed_10m) : null,
          condition: WMO_CODES[current.weather_code ?? -1] ?? 'Ambient outdoor reading',
          location: 'Local area',
        });
      } catch {
        return json({ error: 'Unable to reach weather service.' }, 502);
      }
    }

    // POST /api/enquiries
    if (pathname === '/api/enquiries' && request.method === 'POST') {
      const body = await readJson(request);
      if (!body) return json({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' }, 400);

      const fullName = String(body.fullName ?? '').trim();
      const phone = String(body.phone ?? '').trim();
      const email = String(body.email ?? '').trim();
      const serviceRequired = String(body.serviceRequired ?? '').trim();
      const message = String(body.message ?? '').trim();
      const sourcePage = String(body.sourcePage ?? 'contact').trim().slice(0, 80) || 'contact';
      const website = String(body.website ?? '').trim();

      const fieldErrors: Record<string, string[]> = {};
      if (fullName.length < 2 || fullName.length > 120) {
        fieldErrors.fullName = ['Please enter your full name.'];
      }
      if (!INDIAN_PHONE_RE.test(phone)) {
        fieldErrors.phone = [
          'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).',
        ];
      }
      if (email && !EMAIL_RE.test(email)) {
        fieldErrors.email = ['Please enter a valid email address.'];
      }
      if (!serviceRequired || serviceRequired.length > 100) {
        fieldErrors.serviceRequired = ['Please select a service.'];
      }
      if (message.length < 10 || message.length > 3000) {
        fieldErrors.message = ['Please enter your enquiry description (at least 10 characters).'];
      }

      if (Object.keys(fieldErrors).length > 0) {
        return json({ error: 'Validation failed.', fieldErrors }, 400);
      }
      if (website) {
        return json({ id: 0, message: 'Thank you. Your enquiry has been received.' }, 201);
      }
      if (!env.DB) {
        return json({ error: 'Database binding unavailable.', code: 'DB_UNAVAILABLE' }, 503);
      }

      const summaryText =
        `New Website Enquiry — Klyvanta Solution Pvt Ltd\n\n` +
        `Name: ${fullName}\n` +
        `Mobile: ${phone}\n` +
        `Email: ${email || 'Not provided'}\n` +
        `Service: ${serviceRequired}\n` +
        `Details: ${message}\n` +
        `Source: ${sourcePage}`;

      const [emailStatus, whatsappStatus] = await Promise.all([
        sendEmailNotification(env, {
          subject: `New Enquiry: ${serviceRequired} — ${fullName}`,
          text: summaryText,
          html: `<h2>New Customer Enquiry</h2>
<p><strong>Name:</strong> ${escapeHtml(fullName)}</p>
<p><strong>Mobile:</strong> ${escapeHtml(phone)}</p>
<p><strong>Email:</strong> ${escapeHtml(email || 'Not provided')}</p>
<p><strong>Service Required:</strong> ${escapeHtml(serviceRequired)}</p>
<p><strong>Enquiry Description:</strong><br/>${escapeHtml(message).replace(/\n/g, '<br/>')}</p>`,
          replyTo: email || undefined,
        }),
        sendWhatsAppCloudAlert(env, summaryText),
      ]);

      try {
        const res = await env.DB.prepare(
          `INSERT INTO quote_enquiries
             (full_name, phone, email, service_required, message, source_page, email_status, whatsapp_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        )
          .bind(
            fullName,
            phone,
            email || null,
            serviceRequired,
            message,
            sourcePage,
            emailStatus,
            whatsappStatus,
          )
          .run();

        const waNumber = (env.WHATSAPP_NOTIFY_TO ?? DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '') || DEFAULT_WHATSAPP_NUMBER;
        return json(
          {
            id: res.meta?.last_row_id ?? 0,
            message: 'Thank you! Your enquiry has been recorded. Our team will get back to you shortly.',
            emailStatus,
            whatsappStatus,
            whatsappShareUrl: `https://wa.me/${waNumber}?text=${encodeURIComponent(summaryText)}`,
          },
          201,
        );
      } catch (err) {
        console.error(JSON.stringify({ event: 'enquiry_insert_failed', error: String(err) }));
        return json({ error: 'Could not save enquiry right now.', code: 'DB_ERROR' }, 500);
      }
    }

    // GET /api/enquiries (protected)
    if (pathname === '/api/enquiries' && request.method === 'GET') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const status = url.searchParams.get('status') ?? '';
      const rows = ALLOWED_ENQUIRY_STATUS.has(status)
        ? await env.DB.prepare(
            `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                    message, source_page AS sourcePage, status,
                    email_status AS emailStatus, whatsapp_status AS whatsappStatus,
                    created_at AS createdAt, updated_at AS updatedAt
             FROM quote_enquiries WHERE status = ? ORDER BY created_at DESC LIMIT 300`,
          )
            .bind(status)
            .all()
        : await env.DB.prepare(
            `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                    message, source_page AS sourcePage, status,
                    email_status AS emailStatus, whatsapp_status AS whatsappStatus,
                    created_at AS createdAt, updated_at AS updatedAt
             FROM quote_enquiries ORDER BY created_at DESC LIMIT 300`,
          ).all();

      return json({ enquiries: rows.results ?? [] });
    }

    // PATCH /api/enquiries/:id/status (protected)
    const eqMatch = pathname.match(/^\/api\/enquiries\/(\d+)\/status$/);
    if (eqMatch && request.method === 'PATCH') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const id = Number(eqMatch[1]);
      const body = await readJson(request);
      const status = String(body?.status ?? '');
      if (!ALLOWED_ENQUIRY_STATUS.has(status)) return json({ error: 'Invalid status value.' }, 400);

      const res = await env.DB.prepare(
        `UPDATE quote_enquiries SET status = ?, updated_at = datetime('now') WHERE id = ?`,
      )
        .bind(status, id)
        .run();
      if ((res.meta?.changes ?? 0) === 0) return json({ error: 'Enquiry not found.' }, 404);
      return json({ id, status });
    }

    // DELETE /api/enquiries/:id (protected)
    const eqDelMatch = pathname.match(/^\/api\/enquiries\/(\d+)$/);
    if (eqDelMatch && request.method === 'DELETE') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const id = Number(eqDelMatch[1]);
      const res = await env.DB.prepare('DELETE FROM quote_enquiries WHERE id = ?').bind(id).run();
      if ((res.meta?.changes ?? 0) === 0) return json({ error: 'Enquiry not found.' }, 404);
      return json({ deleted: true, id });
    }

    // POST /api/applications
    if (pathname === '/api/applications' && request.method === 'POST') {
      const body = await readJson(request);
      if (!body) return json({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' }, 400);

      const jobSlug = String(body.jobSlug ?? '').trim().slice(0, 80) || null;
      const roleTitle = String(body.roleTitle ?? '').trim();
      const applicantName = String(body.applicantName ?? '').trim();
      const phone = String(body.phone ?? '').trim();
      const email = String(body.email ?? '').trim();
      const resumeUrl = String(body.resumeUrl ?? '').trim();
      const experienceSummary = String(body.experienceSummary ?? '').trim();
      const website = String(body.website ?? '').trim();

      const fieldErrors: Record<string, string[]> = {};
      if (roleTitle.length < 2 || roleTitle.length > 140) {
        fieldErrors.roleTitle = ['Please select the position you are applying for.'];
      }
      if (applicantName.length < 2 || applicantName.length > 120) {
        fieldErrors.applicantName = ['Please enter your full name.'];
      }
      if (!INDIAN_PHONE_RE.test(phone)) {
        fieldErrors.phone = [
          'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).',
        ];
      }
      if (!EMAIL_RE.test(email)) fieldErrors.email = ['Please enter a valid email address.'];
      if (!resumeUrl || !isSafeHttpUrl(resumeUrl)) {
        fieldErrors.resumeUrl = ['Please provide a valid Resume / CV link (starting with https://).'];
      }
      if (experienceSummary.length > 3000) {
        fieldErrors.experienceSummary = ['Summary must be under 3000 characters.'];
      }
      if (Object.keys(fieldErrors).length > 0) {
        return json({ error: 'Validation failed.', fieldErrors }, 400);
      }
      if (website) return json({ id: 0, message: 'Application received.' }, 201);
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const summaryText =
        `New Job Application — Klyvanta Solution Pvt Ltd\n\n` +
        `Position: ${roleTitle}\n` +
        `Candidate: ${applicantName}\n` +
        `Mobile: ${phone}\n` +
        `Email: ${email}\n` +
        `Resume / CV: ${resumeUrl}\n` +
        `Summary: ${experienceSummary || 'Not provided'}`;

      const emailStatus = await sendEmailNotification(env, {
        subject: `Job Application: ${roleTitle} — ${applicantName}`,
        text: summaryText,
        html: `<h2>New Job Application</h2>
<p><strong>Position Applied For:</strong> ${escapeHtml(roleTitle)}</p>
<p><strong>Candidate Name:</strong> ${escapeHtml(applicantName)}</p>
<p><strong>Mobile Number:</strong> ${escapeHtml(phone)}</p>
<p><strong>Email Address:</strong> ${escapeHtml(email)}</p>
<p><strong>Resume / CV Link:</strong> <a href="${escapeHtml(resumeUrl)}">${escapeHtml(resumeUrl)}</a></p>
<p><strong>Experience / Note:</strong><br/>${escapeHtml(experienceSummary || 'Not provided').replace(/\n/g, '<br/>')}</p>`,
        replyTo: email,
      });

      try {
        const res = await env.DB.prepare(
          `INSERT INTO career_applications
             (job_slug, role_title, applicant_name, phone, email, resume_url, experience_summary, email_status)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        )
          .bind(
            jobSlug,
            roleTitle,
            applicantName,
            phone,
            email,
            resumeUrl,
            experienceSummary,
            emailStatus,
          )
          .run();

        const waNumber = (env.WHATSAPP_NOTIFY_TO ?? DEFAULT_WHATSAPP_NUMBER).replace(/\D/g, '') || DEFAULT_WHATSAPP_NUMBER;
        return json(
          {
            id: res.meta?.last_row_id ?? 0,
            message: 'Your application has been submitted successfully. Our team will review your CV and reach out.',
            emailStatus,
            whatsappShareUrl: `https://wa.me/${waNumber}?text=${encodeURIComponent(summaryText)}`,
          },
          201,
        );
      } catch (err) {
        console.error(JSON.stringify({ event: 'application_insert_failed', error: String(err) }));
        return json({ error: 'Could not save application right now.', code: 'DB_ERROR' }, 500);
      }
    }

    // GET /api/applications (protected)
    if (pathname === '/api/applications' && request.method === 'GET') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const rows = await env.DB.prepare(
        `SELECT id, job_slug AS jobOpeningId, role_title AS roleTitle,
                applicant_name AS applicantName, phone, email,
                resume_url AS resumeUrl, experience_summary AS experienceSummary,
                status, email_status AS emailStatus,
                created_at AS createdAt, updated_at AS updatedAt
         FROM career_applications ORDER BY created_at DESC LIMIT 300`,
      ).all();
      return json({ applications: rows.results ?? [] });
    }

    // PATCH /api/applications/:id/status (protected)
    const appMatch = pathname.match(/^\/api\/applications\/(\d+)\/status$/);
    if (appMatch && request.method === 'PATCH') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const id = Number(appMatch[1]);
      const body = await readJson(request);
      const status = String(body?.status ?? '');
      if (!ALLOWED_APP_STATUS.has(status)) return json({ error: 'Invalid status value.' }, 400);

      const res = await env.DB.prepare(
        `UPDATE career_applications SET status = ?, updated_at = datetime('now') WHERE id = ?`,
      )
        .bind(status, id)
        .run();
      if ((res.meta?.changes ?? 0) === 0) return json({ error: 'Application not found.' }, 404);
      return json({ id, status });
    }

    // DELETE /api/applications/:id (protected)
    const appDelMatch = pathname.match(/^\/api\/applications\/(\d+)$/);
    if (appDelMatch && request.method === 'DELETE') {
      const auth = await requireAdmin(request, env);
      if (auth instanceof Response) return auth;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const id = Number(appDelMatch[1]);
      const res = await env.DB.prepare('DELETE FROM career_applications WHERE id = ?').bind(id).run();
      if ((res.meta?.changes ?? 0) === 0) return json({ error: 'Application not found.' }, 404);
      return json({ deleted: true, id });
    }

    return json({ error: 'API route not found.' }, 404);
  },
};

import { CANONICAL_SITE_DATA, QUOTE_SERVICE_OPTIONS } from '../server/src/data/seedData';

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
  ADMIN_TOKEN?: string;
}

const INDIAN_PHONE_RE = /^(?:\+91[\s-]?)?[6-9][0-9]{9}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ENQUIRY_STATUS = new Set(['new', 'contacted', 'quoted', 'closed']);
const ALLOWED_APP_STATUS = new Set(['received', 'shortlisted', 'interviewing', 'closed']);
const ALLOWED_SERVICES = new Set<string>(QUOTE_SERVICE_OPTIONS);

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

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i += 1) {
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return mismatch === 0;
}

function checkAdminAuth(request: Request, env: Env): Response | null {
  const expected = (env.ADMIN_TOKEN ?? '').trim();
  if (!expected) return null;
  const header = request.headers.get('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  if (!token) {
    return json({ error: 'Admin authorization token required.', code: 'ADMIN_AUTH_REQUIRED' }, 401);
  }
  if (!timingSafeEqual(expected, token)) {
    return json({ error: 'Invalid admin token.', code: 'ADMIN_AUTH_INVALID' }, 403);
  }
  return null;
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
        adminAuthEnabled: Boolean((env.ADMIN_TOKEN ?? '').trim()),
        db: {
          connected,
          database: 'klyvanta-hvac-db (D1)',
          host: 'cloudflare-d1',
          port: 0,
          ...(dbError ? { error: dbError } : {}),
        },
      });
    }

    // Read-only canonical site data endpoints
    if (pathname === '/api/site-data' && request.method === 'GET') {
      return json({ source: 'snapshot', ...CANONICAL_SITE_DATA });
    }
    if (pathname === '/api/services' && request.method === 'GET') {
      return json({
        source: 'snapshot',
        services: CANONICAL_SITE_DATA.services,
        footerServices: CANONICAL_SITE_DATA.footerServices,
        amcPlans: CANONICAL_SITE_DATA.amcPlans,
      });
    }
    if (pathname === '/api/directors' && request.method === 'GET') {
      return json({ source: 'snapshot', directors: CANONICAL_SITE_DATA.directors });
    }
    if (pathname === '/api/testimonials' && request.method === 'GET') {
      return json({ source: 'snapshot', testimonials: CANONICAL_SITE_DATA.testimonials });
    }
    if (pathname === '/api/faqs' && request.method === 'GET') {
      return json({ source: 'snapshot', faqs: CANONICAL_SITE_DATA.faqs });
    }
    if (pathname === '/api/careers' && request.method === 'GET') {
      return json({
        source: 'snapshot',
        jobOpenings: CANONICAL_SITE_DATA.jobOpenings,
        careerBenefits: CANONICAL_SITE_DATA.careerBenefits,
        careerEmailSubjects: CANONICAL_SITE_DATA.careerEmailSubjects,
      });
    }
    if (pathname === '/api/projects' && request.method === 'GET') {
      return json({
        source: 'snapshot',
        spacesServed: CANONICAL_SITE_DATA.spacesServed,
        testimonials: CANONICAL_SITE_DATA.testimonials,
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
      if (!ALLOWED_SERVICES.has(serviceRequired)) {
        fieldErrors.serviceRequired = ['Please select a service.'];
      }
      if (message.length < 10 || message.length > 3000) {
        fieldErrors.message = ['Please enter your project details (at least 10 characters).'];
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

      try {
        const res = await env.DB.prepare(
          `INSERT INTO quote_enquiries (full_name, phone, email, service_required, message, source_page)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
          .bind(fullName, phone, email || null, serviceRequired, message, sourcePage)
          .run();
        return json(
          {
            id: res.meta?.last_row_id ?? 0,
            message: 'Thank you! Your enquiry has been saved. Our team will get back to you shortly.',
          },
          201,
        );
      } catch (err) {
        console.error(JSON.stringify({ event: 'enquiry_insert_failed', error: String(err) }));
        return json({ error: 'Could not save enquiry right now.', code: 'DB_ERROR' }, 500);
      }
    }

    // GET /api/enquiries
    if (pathname === '/api/enquiries' && request.method === 'GET') {
      const denied = checkAdminAuth(request, env);
      if (denied) return denied;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const status = url.searchParams.get('status') ?? '';
      const rows = ALLOWED_ENQUIRY_STATUS.has(status)
        ? await env.DB.prepare(
            `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                    message, source_page AS sourcePage, status, created_at AS createdAt, updated_at AS updatedAt
             FROM quote_enquiries WHERE status = ? ORDER BY created_at DESC LIMIT 200`,
          )
            .bind(status)
            .all()
        : await env.DB.prepare(
            `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                    message, source_page AS sourcePage, status, created_at AS createdAt, updated_at AS updatedAt
             FROM quote_enquiries ORDER BY created_at DESC LIMIT 200`,
          ).all();

      return json({ enquiries: rows.results ?? [] });
    }

    // PATCH /api/enquiries/:id/status
    const eqMatch = pathname.match(/^\/api\/enquiries\/(\d+)\/status$/);
    if (eqMatch && request.method === 'PATCH') {
      const denied = checkAdminAuth(request, env);
      if (denied) return denied;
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

    // POST /api/applications
    if (pathname === '/api/applications' && request.method === 'POST') {
      const body = await readJson(request);
      if (!body) return json({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' }, 400);

      const jobSlug = String(body.jobSlug ?? '').trim().slice(0, 80) || null;
      const roleTitle = String(body.roleTitle ?? '').trim();
      const applicantName = String(body.applicantName ?? '').trim();
      const phone = String(body.phone ?? '').trim();
      const email = String(body.email ?? '').trim();
      const experienceSummary = String(body.experienceSummary ?? '').trim();
      const website = String(body.website ?? '').trim();

      const fieldErrors: Record<string, string[]> = {};
      if (roleTitle.length < 2) fieldErrors.roleTitle = ['Please select a role.'];
      if (applicantName.length < 2 || applicantName.length > 120) {
        fieldErrors.applicantName = ['Please enter your full name.'];
      }
      if (!INDIAN_PHONE_RE.test(phone)) {
        fieldErrors.phone = [
          'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).',
        ];
      }
      if (!EMAIL_RE.test(email)) fieldErrors.email = ['Please enter a valid email address.'];
      if (experienceSummary.length < 15 || experienceSummary.length > 3000) {
        fieldErrors.experienceSummary = [
          'Please share a brief summary of your experience (at least 15 characters).',
        ];
      }
      if (Object.keys(fieldErrors).length > 0) {
        return json({ error: 'Validation failed.', fieldErrors }, 400);
      }
      if (website) return json({ id: 0, message: 'Application received.' }, 201);
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      try {
        const res = await env.DB.prepare(
          `INSERT INTO career_applications (job_slug, role_title, applicant_name, phone, email, experience_summary)
           VALUES (?, ?, ?, ?, ?, ?)`,
        )
          .bind(jobSlug, roleTitle, applicantName, phone, email, experienceSummary)
          .run();
        return json(
          {
            id: res.meta?.last_row_id ?? 0,
            message: 'Your application has been submitted successfully. Our team will review and reach out.',
          },
          201,
        );
      } catch (err) {
        console.error(JSON.stringify({ event: 'application_insert_failed', error: String(err) }));
        return json({ error: 'Could not save application right now.', code: 'DB_ERROR' }, 500);
      }
    }

    // GET /api/applications
    if (pathname === '/api/applications' && request.method === 'GET') {
      const denied = checkAdminAuth(request, env);
      if (denied) return denied;
      if (!env.DB) return json({ error: 'Database unavailable.', code: 'DB_UNAVAILABLE' }, 503);

      const rows = await env.DB.prepare(
        `SELECT id, job_slug AS jobOpeningId, role_title AS roleTitle,
                applicant_name AS applicantName, phone, email,
                experience_summary AS experienceSummary, status,
                created_at AS createdAt, updated_at AS updatedAt
         FROM career_applications ORDER BY created_at DESC LIMIT 200`,
      ).all();
      return json({ applications: rows.results ?? [] });
    }

    // PATCH /api/applications/:id/status
    const appMatch = pathname.match(/^\/api\/applications\/(\d+)\/status$/);
    if (appMatch && request.method === 'PATCH') {
      const denied = checkAdminAuth(request, env);
      if (denied) return denied;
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

    return json({ error: 'API route not found.' }, 404);
  },
};

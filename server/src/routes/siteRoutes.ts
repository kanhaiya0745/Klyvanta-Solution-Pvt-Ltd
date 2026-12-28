import { Router } from 'express';
import type { RowDataPacket } from 'mysql2/promise';
import { checkDbHealth, pool } from '../config/db.js';
import {
  CANONICAL_SITE_DATA,
  QUOTE_SERVICE_OPTIONS,
  type SiteDataPayload,
} from '../data/seedData.js';
import { env } from '../config/env.js';

export const siteRouter = Router();

function parseJsonArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

async function fetchSiteDataFromMysql(): Promise<SiteDataPayload> {
  const [
    [companyRows],
    [phoneRows],
    [pillarRows],
    [serviceRows],
    [catalogRows],
    [statRows],
    [whyRows],
    [stepRows],
    [directorRows],
    [spaceRows],
    [testimonialRows],
    [faqRows],
    [jobRows],
    [benefitRows],
    [subjectRows],
  ] = await Promise.all([
    pool.query<RowDataPacket[]>('SELECT * FROM company_profile WHERE id = 1 LIMIT 1'),
    pool.query<RowDataPacket[]>('SELECT display_number, tel_href, is_primary FROM company_phones ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, title, description FROM company_pillars ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, title, category, short_description, icon_name, image_url, featured_on_home, inquiry_option FROM services ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT group_name, label FROM service_catalog_items ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, metric_value, suffix, label FROM stats ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, title, description, icon_name FROM why_choose_items ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT step_number, title, description, icon_name FROM process_steps ORDER BY step_number ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, name, role, qualification, bio, photo_url FROM directors ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, label, icon_name FROM spaces_served ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, client_name, location, quote, avatar_url FROM testimonials ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT slug, question, answer FROM faqs ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT id, slug, title, department, location, icon_name, eligibility_heading, eligibility_json, skills_json, experience_note FROM job_openings WHERE is_active = TRUE ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT benefit_text FROM career_benefits ORDER BY sort_order ASC'),
    pool.query<RowDataPacket[]>('SELECT subject_line FROM career_email_subjects ORDER BY sort_order ASC'),
  ]);

  if (!companyRows.length) {
    throw new Error('company_profile row missing — run `npm run db:init`.');
  }

  const c = companyRows[0];

  return {
    source: 'mysql',
    company: {
      name: String(c.name),
      legalName: String(c.legal_name),
      tagline: String(c.tagline),
      motto: String(c.motto),
      registrationNote: String(c.registration_note),
      cin: c.cin ? String(c.cin) : CANONICAL_SITE_DATA.company.cin,
      gstin: c.gstin ? String(c.gstin) : CANONICAL_SITE_DATA.company.gstin,
      pan: c.pan ? String(c.pan) : CANONICAL_SITE_DATA.company.pan,
      tan: c.tan ? String(c.tan) : CANONICAL_SITE_DATA.company.tan,
      heroHeading: String(c.hero_heading),
      heroSubheading: String(c.hero_subheading),
      aboutHeading: String(c.about_heading),
      aboutParagraph1: String(c.about_paragraph_1),
      aboutParagraph2: String(c.about_paragraph_2),
      footerSummary: String(c.footer_summary),
      address: String(c.address),
      email: String(c.email),
      workingHours: String(c.working_hours),
      whatsappUrl: String(c.whatsapp_url),
      phones: phoneRows.map((p) => ({
        displayNumber: String(p.display_number),
        telHref: String(p.tel_href),
        isPrimary: Boolean(p.is_primary),
      })),
    },
    pillars: pillarRows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      description: String(r.description),
    })),
    services: serviceRows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      category: String(r.category),
      shortDescription: String(r.short_description),
      iconName: String(r.icon_name),
      imageUrl: r.image_url ? String(r.image_url) : null,
      featuredOnHome: Boolean(r.featured_on_home),
      inquiryOption: String(r.inquiry_option),
    })),
    footerServices: catalogRows
      .filter((r) => r.group_name === 'footer_service')
      .map((r) => String(r.label)),
    amcPlans: catalogRows
      .filter((r) => r.group_name === 'amc_plan')
      .map((r) => String(r.label)),
    stats: statRows.map((r) => ({
      slug: String(r.slug),
      metricValue: Number(r.metric_value),
      suffix: String(r.suffix),
      label: String(r.label),
    })),
    whyChoose: whyRows.map((r) => ({
      slug: String(r.slug),
      title: String(r.title),
      description: String(r.description),
      iconName: String(r.icon_name),
    })),
    processSteps: stepRows.map((r) => ({
      stepNumber: Number(r.step_number),
      title: String(r.title),
      description: String(r.description),
      iconName: String(r.icon_name),
    })),
    directors: directorRows.map((r) => ({
      slug: String(r.slug),
      name: String(r.name),
      role: String(r.role),
      qualification: String(r.qualification),
      bio: String(r.bio),
      photoUrl: String(r.photo_url),
    })),
    spacesServed: spaceRows.map((r) => ({
      slug: String(r.slug),
      label: String(r.label),
      iconName: String(r.icon_name),
    })),
    testimonials: testimonialRows.map((r) => ({
      slug: String(r.slug),
      clientName: String(r.client_name),
      location: String(r.location),
      quote: String(r.quote),
      avatarUrl: String(r.avatar_url),
    })),
    faqs: faqRows.map((r) => ({
      slug: String(r.slug),
      question: String(r.question),
      answer: String(r.answer),
    })),
    jobOpenings: jobRows.map((r) => ({
      id: Number(r.id),
      slug: String(r.slug),
      title: String(r.title),
      department: String(r.department),
      location: String(r.location),
      iconName: String(r.icon_name),
      eligibilityHeading: String(r.eligibility_heading),
      eligibility: parseJsonArray(r.eligibility_json),
      skills: parseJsonArray(r.skills_json),
      experienceNote: r.experience_note ? String(r.experience_note) : null,
    })),
    careerBenefits: benefitRows.map((r) => String(r.benefit_text)),
    careerEmailSubjects: subjectRows.map((r) => String(r.subject_line)),
    quoteServiceOptions: [...QUOTE_SERVICE_OPTIONS],
  };
}

async function getSiteData(): Promise<SiteDataPayload> {
  try {
    return await fetchSiteDataFromMysql();
  } catch (err) {
    if (env.nodeEnv === 'production') {
      throw err;
    }
    console.warn(
      '[siteRoutes] Falling back to canonical read-only snapshot (MySQL unavailable):',
      err instanceof Error ? err.message : err,
    );
    return {
      source: 'snapshot',
      ...CANONICAL_SITE_DATA,
    };
  }
}

siteRouter.get('/health', async (_req, res) => {
  const db = await checkDbHealth();
  res.status(200).json({
    status: 'ok',
    service: 'klyvanta-hvac-api',
    adminAuthEnabled: Boolean(env.adminToken),
    db,
  });
});

siteRouter.get('/site-data', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json(data);
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/services', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({
      source: data.source,
      services: data.services,
      footerServices: data.footerServices,
      amcPlans: data.amcPlans,
    });
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/directors', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({ source: data.source, directors: data.directors });
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/testimonials', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({ source: data.source, testimonials: data.testimonials });
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/faqs', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({ source: data.source, faqs: data.faqs });
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/careers', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({
      source: data.source,
      jobOpenings: data.jobOpenings,
      careerBenefits: data.careerBenefits,
      careerEmailSubjects: data.careerEmailSubjects,
    });
  } catch (err) {
    next(err);
  }
});

siteRouter.get('/projects', async (_req, res, next) => {
  try {
    const data = await getSiteData();
    res.json({
      source: data.source,
      spacesServed: data.spacesServed,
      testimonials: data.testimonials,
    });
  } catch (err) {
    next(err);
  }
});

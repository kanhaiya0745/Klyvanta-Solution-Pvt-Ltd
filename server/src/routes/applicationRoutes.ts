import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { requireAdminToken } from '../middleware/adminAuth.js';
import { HttpError } from '../middleware/errorHandler.js';

export const applicationRouter = Router();

const createApplicationSchema = z.object({
  jobSlug: z.string().trim().max(80).optional(),
  roleTitle: z.string().trim().min(2, 'Please select a role.').max(140),
  applicantName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?)?[6-9][0-9]{9}$/,
      'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).',
    ),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  resumeUrl: z
    .string()
    .trim()
    .url('Please provide a valid Resume / CV link (starting with https://).')
    .refine((u) => u.startsWith('https://') || u.startsWith('http://'), {
      message: 'Resume / CV link must start with https:// or http://',
    }),
  experienceSummary: z.string().trim().max(3000).optional().default(''),
  website: z.string().optional(),
});

const updateStatusSchema = z.object({
  status: z.enum(['received', 'shortlisted', 'interviewing', 'closed']),
});

applicationRouter.post('/', async (req, res, next) => {
  try {
    const parsed = createApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    if (parsed.data.website && parsed.data.website.trim() !== '') {
      res.status(201).json({ id: 0, message: 'Application received.' });
      return;
    }

    const { jobSlug, roleTitle, applicantName, phone, email, resumeUrl, experienceSummary } = parsed.data;

    let jobOpeningId: number | null = null;
    if (jobSlug) {
      const [jobRows] = await pool.query<RowDataPacket[]>(
        'SELECT id FROM job_openings WHERE slug = ? LIMIT 1',
        [jobSlug],
      );
      if (jobRows.length > 0) {
        jobOpeningId = Number(jobRows[0].id);
      }
    }

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO career_applications
         (job_opening_id, role_title, applicant_name, phone, email, resume_url, experience_summary)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [jobOpeningId, roleTitle, applicantName, phone, email, resumeUrl, experienceSummary],
    );

    res.status(201).json({
      id: result.insertId,
      message: 'Your application has been submitted successfully. Our team will review your CV and reach out.',
      emailStatus: 'not_configured',
    });
  } catch (err) {
    next(err);
  }
});

applicationRouter.get('/', requireAdminToken, async (_req, res, next) => {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT id, job_opening_id AS jobOpeningId, role_title AS roleTitle,
              applicant_name AS applicantName, phone, email,
              resume_url AS resumeUrl, experience_summary AS experienceSummary,
              status, email_status AS emailStatus,
              created_at AS createdAt, updated_at AS updatedAt
       FROM career_applications
       ORDER BY created_at DESC
       LIMIT 200`,
    );
    res.json({ applications: rows });
  } catch (err) {
    next(err);
  }
});

applicationRouter.patch('/:id/status', requireAdminToken, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new HttpError(400, 'Invalid application ID.');
    }

    const parsed = updateStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'UPDATE career_applications SET status = ? WHERE id = ?',
      [parsed.data.status, id],
    );

    if (result.affectedRows === 0) {
      throw new HttpError(404, 'Application not found.');
    }

    res.json({ id, status: parsed.data.status });
  } catch (err) {
    next(err);
  }
});

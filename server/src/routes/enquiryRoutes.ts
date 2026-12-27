import { Router } from 'express';
import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { z } from 'zod';
import { pool } from '../config/db.js';
import { QUOTE_SERVICE_OPTIONS } from '../data/seedData.js';
import { requireAdminToken } from '../middleware/adminAuth.js';
import { HttpError } from '../middleware/errorHandler.js';

export const enquiryRouter = Router();

const createEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.').max(120),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?)?[6-9][0-9]{9}$/,
      'Enter a valid Indian mobile number (10 digits starting with 6-9, optionally with +91).',
    ),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(160)
    .optional()
    .or(z.literal('')),
  serviceRequired: z.enum(QUOTE_SERVICE_OPTIONS, {
    errorMap: () => ({ message: 'Please select a service.' }),
  }),
  message: z.string().trim().min(10, 'Please enter your project details (at least 10 characters).').max(3000),
  sourcePage: z.string().trim().max(80).optional().default('contact'),
  website: z.string().optional(), // honeypot trap
});

const updateStatusSchema = z.object({
  status: z.enum(['new', 'contacted', 'quoted', 'closed']),
});

enquiryRouter.post('/', async (req, res, next) => {
  try {
    const parsed = createEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: 'Validation failed.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      });
      return;
    }

    // Silent drop if honeypot is populated
    if (parsed.data.website && parsed.data.website.trim() !== '') {
      res.status(201).json({ id: 0, message: 'Thank you. Your enquiry has been received.' });
      return;
    }

    const { fullName, phone, email, serviceRequired, message, sourcePage } = parsed.data;

    const [result] = await pool.execute<ResultSetHeader>(
      `INSERT INTO quote_enquiries
         (full_name, phone, email, service_required, message, source_page)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [fullName, phone, email ? email : null, serviceRequired, message, sourcePage],
    );

    res.status(201).json({
      id: result.insertId,
      message: 'Thank you! Your enquiry has been saved. Our team will get back to you shortly.',
    });
  } catch (err) {
    next(err);
  }
});

enquiryRouter.get('/', requireAdminToken, async (req, res, next) => {
  try {
    const statusFilter = typeof req.query.status === 'string' ? req.query.status : '';
    const allowedStatuses = new Set(['new', 'contacted', 'quoted', 'closed']);

    const [rows] = allowedStatuses.has(statusFilter)
      ? await pool.query<RowDataPacket[]>(
          `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                  message, source_page AS sourcePage, status, created_at AS createdAt, updated_at AS updatedAt
           FROM quote_enquiries
           WHERE status = ?
           ORDER BY created_at DESC
           LIMIT 200`,
          [statusFilter],
        )
      : await pool.query<RowDataPacket[]>(
          `SELECT id, full_name AS fullName, phone, email, service_required AS serviceRequired,
                  message, source_page AS sourcePage, status, created_at AS createdAt, updated_at AS updatedAt
           FROM quote_enquiries
           ORDER BY created_at DESC
           LIMIT 200`,
        );

    res.json({ enquiries: rows });
  } catch (err) {
    next(err);
  }
});

enquiryRouter.patch('/:id/status', requireAdminToken, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      throw new HttpError(400, 'Invalid enquiry ID.');
    }

    const parsed = updateStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'UPDATE quote_enquiries SET status = ? WHERE id = ?',
      [parsed.data.status, id],
    );

    if (result.affectedRows === 0) {
      throw new HttpError(404, 'Enquiry not found.');
    }

    res.json({ id, status: parsed.data.status });
  } catch (err) {
    next(err);
  }
});

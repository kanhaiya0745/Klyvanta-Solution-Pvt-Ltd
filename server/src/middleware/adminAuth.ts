import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { env } from '../config/env.js';

export function requireAdminToken(req: Request, res: Response, next: NextFunction): void {
  if (!env.adminToken) {
    next();
    return;
  }

  const header = req.header('authorization') ?? '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';

  if (!token) {
    res.status(401).json({ error: 'Admin authorization token required.', code: 'ADMIN_AUTH_REQUIRED' });
    return;
  }

  const expected = Buffer.from(env.adminToken, 'utf8');
  const received = Buffer.from(token, 'utf8');

  if (expected.length !== received.length || !crypto.timingSafeEqual(expected, received)) {
    res.status(403).json({ error: 'Invalid admin token.', code: 'ADMIN_AUTH_INVALID' });
    return;
  }

  next();
}

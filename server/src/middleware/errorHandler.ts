import type { NextFunction, Request, Response } from 'express';

export class HttpError extends Error {
  status: number;
  code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export function isMysqlUnavailableError(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = (err as { code?: string }).code;
  return (
    code === 'ECONNREFUSED' ||
    code === 'PROTOCOL_CONNECTION_LOST' ||
    code === 'ER_ACCESS_DENIED_ERROR' ||
    code === 'ER_BAD_DB_ERROR' ||
    code === 'ENOTFOUND' ||
    code === 'ETIMEDOUT'
  );
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'API route not found.' });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof HttpError) {
    res.status(err.status).json({ error: err.message, code: err.code });
    return;
  }

  if (err instanceof SyntaxError && 'body' in err) {
    res.status(400).json({ error: 'Invalid JSON request body.', code: 'INVALID_JSON' });
    return;
  }

  if (isMysqlUnavailableError(err)) {
    res.status(503).json({
      error:
        'MySQL database is currently unavailable. Please start MySQL and run `npm run db:init`, or reach us at +91 88825 27986 / klyvantasolutionpvtltd@gmail.com.',
      code: 'DB_UNAVAILABLE',
    });
    return;
  }

  console.error('[API ERROR]', err);
  res.status(500).json({ error: 'Internal server error.' });
}

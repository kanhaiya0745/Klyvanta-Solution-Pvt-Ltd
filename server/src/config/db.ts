import mysql from 'mysql2/promise';
import { env } from './env.js';

export const pool = mysql.createPool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  namedPlaceholders: false,
});

export interface DbHealth {
  connected: boolean;
  database: string;
  host: string;
  port: number;
  error?: string;
}

export async function checkDbHealth(): Promise<DbHealth> {
  try {
    const conn = await pool.getConnection();
    await conn.ping();
    conn.release();
    return {
      connected: true,
      database: env.db.database,
      host: env.db.host,
      port: env.db.port,
    };
  } catch (err) {
    return {
      connected: false,
      database: env.db.database,
      host: env.db.host,
      port: env.db.port,
      error: err instanceof Error ? err.message : 'Unable to connect to MySQL',
    };
  }
}

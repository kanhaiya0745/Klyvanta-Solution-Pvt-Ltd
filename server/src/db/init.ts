import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import mysql from 'mysql2/promise';
import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runSqlFile(conn: mysql.Connection, filePath: string): Promise<void> {
  const sql = await fs.readFile(filePath, 'utf8');
  await conn.query(sql);
}

async function main(): Promise<void> {
  const rootDir = path.resolve(__dirname, '../../../');
  const schemaPath = path.join(rootDir, 'database', 'schema.sql');
  const seedPath = path.join(rootDir, 'database', 'seed.sql');

  console.log(`Connecting to MySQL at ${env.db.host}:${env.db.port} as ${env.db.user}...`);

  const conn = await mysql.createConnection({
    host: env.db.host,
    port: env.db.port,
    user: env.db.user,
    password: env.db.password,
    multipleStatements: true,
  });

  try {
    console.log(`Applying schema from ${schemaPath}...`);
    await runSqlFile(conn, schemaPath);
    console.log(`Applying idempotent seed data from ${seedPath}...`);
    await runSqlFile(conn, seedPath);
    console.log(`Database "${env.db.database}" initialized and seeded successfully.`);
  } finally {
    await conn.end();
  }
}

main().catch((err) => {
  console.error('Database initialization failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});

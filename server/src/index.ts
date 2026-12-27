import { createApp } from './app.js';
import { checkDbHealth } from './config/db.js';
import { env } from './config/env.js';

const app = createApp();

app.listen(env.port, async () => {
  console.log(`Klyvanta HVAC API listening on http://localhost:${env.port}`);
  const db = await checkDbHealth();
  if (db.connected) {
    console.log(`Connected to MySQL database "${db.database}" at ${db.host}:${db.port}`);
  } else {
    console.warn(
      `[WARN] MySQL not connected (${db.error}). Read-only site snapshot active in dev; quote/career submissions require MySQL. Run \`npm run db:init\` once MySQL is running.`,
    );
  }
});

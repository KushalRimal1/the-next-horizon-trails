import { createClient } from '@libsql/client';
const db = createClient({ url: 'file:./tnh.db' });
for (const t of ['treks','tours','helicopter_tours']) {
  const r = await db.execute(`SELECT id, slug, duration_days, featured, content_status FROM ${t} ORDER BY id`);
  console.log(t, r.rows);
}

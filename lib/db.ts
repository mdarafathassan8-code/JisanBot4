import { createClient } from '@libsql/client';

export const db = createClient({
  url: process.env.TURSO_DATABASE_URL!,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

let initialized = false;
export async function initDb() {
  if (initialized) return;
  await db.batch([
    { sql: `CREATE TABLE IF NOT EXISTS requests (id INTEGER PRIMARY KEY AUTOINCREMENT, trader_id TEXT NOT NULL UNIQUE, status TEXT NOT NULL DEFAULT 'pending', reject_reason TEXT, approved_at TEXT, expires_at TEXT, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, file_url TEXT)`, args: [] },
    { sql: `CREATE INDEX IF NOT EXISTS idx_requests_trader_id ON requests(trader_id)`, args: [] },
  ], 'write');
  initialized = true;
}

export type RequestRow = {
  id: number; trader_id: string; status: string; reject_reason: string | null;
  approved_at: string | null; expires_at: string | null; created_at: string; updated_at: string; file_url: string | null;
};

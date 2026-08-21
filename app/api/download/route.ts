import { NextResponse } from 'next/server';
import { db, initDb } from '@/lib/db';

export async function GET(req: Request) {
  await initDb();
  const id = new URL(req.url).searchParams.get('traderId') || '';
  if (!/^\d{8}$/.test(id)) return NextResponse.json({ error: 'Invalid Trader ID' }, { status: 400 });
  const r = await db.execute({ sql: "SELECT file_url, expires_at, status FROM requests WHERE trader_id=? LIMIT 1", args: [id] });
  if (!r.rows.length) return NextResponse.json({ error: 'Trader ID not found.' }, { status: 404 });
  const x = r.rows[0] as any;
  if (x.status !== 'approved') return NextResponse.json({ error: 'Trader ID is not approved.' }, { status: 403 });
  if (!x.expires_at || new Date(x.expires_at).getTime() > Date.now()) return NextResponse.json({ error: 'Countdown is not finished yet.' }, { status: 403 });
  if (!x.file_url) return NextResponse.json({ error: 'Bot file has not been uploaded yet.' }, { status: 404 });
  return NextResponse.redirect(x.file_url);
}

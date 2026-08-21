import { NextResponse } from 'next/server'; import { isAdmin } from '@/lib/auth'; import { db, initDb } from '@/lib/db';
export async function GET(){if(!await isAdmin())return NextResponse.json({error:'Unauthorized'},{status:401});await initDb();const r=await db.execute('SELECT * FROM requests ORDER BY id DESC');return NextResponse.json(r.rows);}

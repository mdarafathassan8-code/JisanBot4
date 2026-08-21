import { NextResponse } from 'next/server';
import { db, initDb } from '@/lib/db';

export async function POST(req: Request){
 await initDb(); const body=await req.json().catch(()=>({})); const traderId=String(body.traderId||'');
 if(!/^\d{8}$/.test(traderId)) return NextResponse.json({error:'Trader ID must be exactly 8 digits.'},{status:400});
 const r=await db.execute({sql:'SELECT * FROM requests WHERE trader_id=? LIMIT 1',args:[traderId]});
 if(r.rows.length){const x=r.rows[0] as any; return NextResponse.json({status:x.status,reason:x.reject_reason,expiresAt:x.expires_at,approved:x.status==='approved'});}
 const now=new Date().toISOString(); await db.execute({sql:'INSERT INTO requests (trader_id,status,created_at,updated_at) VALUES (?,\'pending\',?,?)',args:[traderId,now,now]});
 return NextResponse.json({status:'pending'});
}

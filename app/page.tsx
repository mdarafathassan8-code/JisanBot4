'use client';
import { useEffect, useState } from 'react';

function format(ms:number){if(ms<=0)return '00:00:00';const s=Math.floor(ms/1000);const d=Math.floor(s/86400);const h=Math.floor((s%86400)/3600);const m=Math.floor((s%3600)/60);const sec=s%60;return `${String(d).padStart(2,'0')}d ${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(sec).padStart(2,'0')}`}
export default function Home(){
 const [id,setId]=useState(''); const [state,setState]=useState<any>(null); const [loading,setLoading]=useState(false); const [now,setNow]=useState(Date.now());
 useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
 async function submit(e:React.FormEvent){e.preventDefault();setLoading(true);setState(null);const r=await fetch('/api/requests',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({traderId:id})});const j=await r.json();setState(j);setLoading(false)}
 const remaining=state?.expiresAt?new Date(state.expiresAt).getTime()-now:0;
 return <main className="wrap"><section className="card">
  <div className="logo">JT</div><h1>JISAN TRADER REFUND BOT</h1><p className="sub">আপনার Trader ID যাচাই করে রিফান্ড বট অ্যাক্সেসের জন্য আবেদন করুন।</p>
  <div className="steps"><span className="dot on"/><span className={'dot '+(state?'on':'')}/><span className={'dot '+(state?.approved?'on':'')}/></div>
  {!state && <form onSubmit={submit}><label className="label">TRADER ID — ৮ সংখ্যার কোড</label><input className="input" inputMode="numeric" maxLength={8} pattern="[0-9]{8}" value={id} onChange={e=>setId(e.target.value.replace(/\D/g,''))} placeholder="12345678" required/><button className="btn" disabled={loading||id.length!==8}>{loading?'যাচাই হচ্ছে...':'CONFIRM TRADER ID'}</button></form>}
  {state && <>
   {state.status==='pending' && <div className="notice">আপনার <b>{id}</b> নম্বরের রিকোয়েস্ট অ্যাডমিন প্যানেলে পাঠানো হয়েছে। অ্যাডমিন অনুমোদন করলে পরবর্তী ধাপ চালু হবে।</div>}
   {state.status==='rejected' && <div className="notice error"><b>রিকোয়েস্ট রিজেক্ট করা হয়েছে</b><br/>{state.reason}</div>}
   {state.status==='approved' && remaining>0 && <><div className="notice success">আপনার আবেদন অনুমোদিত হয়েছে। ৩ দিনের কাউন্টডাউন শুরু হয়েছে।</div><div className="timer">{format(remaining)}</div><div className="notice">তিন দিন পরে আপনি আপনার বটটি বুঝে পাবেন। একই Trader ID দিয়ে আবার ঢুকলে এই একই কাউন্টডাউন থেকেই সময় দেখাবে।</div></>}
   {state.status==='approved' && remaining<=0 && <><div className="notice success"><b>আপনার বট প্রস্তুত।</b><br/>কাউন্টডাউন শেষ হয়েছে। এখন ফাইল অ্যাক্সেস করতে পারবেন।</div><a className="btn" style={{display:'block',textAlign:'center',textDecoration:'none'}} href={`/api/download?traderId=${id}`}>DOWNLOAD BOT FILE</a></>}
   <div className="notice small">তিন দিনের সময়টি আপনার Trader ID অনুমোদনের সময় থেকে গণনা করা হয়। এই সময়ের মধ্যে আপনার কাঙ্ক্ষিত বট প্রস্তুত করার প্রক্রিয়া সম্পন্ন হবে।</div>
   <button className="btn" onClick={()=>setState(null)}>BACK / CHECK AGAIN</button>
  </>}
  <div className="footer">Secure verification portal • JISAN TRADER</div>
 </section></main>
}

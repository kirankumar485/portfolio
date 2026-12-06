import { NextResponse } from "next/server";
const hits=new Map<string,number>();
export async function POST(req:Request){
  const ip=req.headers.get("x-forwarded-for")||"x",now=Date.now();
  if(now-(hits.get(ip)||0)<30000) return NextResponse.json({error:"rate"},{status:429});
  hits.set(ip,now);
  const d=await req.json();
  if(d.website) return NextResponse.json({ok:true}); // honeypot
  if(!d.name||!/^\S+@\S+\.\S+$/.test(d.email||"")||!d.subject||(d.message||"").length<10) return NextResponse.json({error:"invalid"},{status:400});
  const esc=(s:string)=>String(s).replace(/[<>&]/g,c=>({"<":"&lt;",">":"&gt;","&":"&amp;"}[c]!));
  const r=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${process.env.RESEND_API_KEY}`,"Content-Type":"application/json"},
    body:JSON.stringify({from:"Portfolio <onboarding@resend.dev>",to:process.env.CONTACT_TO,reply_to:d.email,subject:`[Portfolio] ${d.subject}`,html:`<p><b>${esc(d.name)}</b> (${esc(d.email)}) ${esc(d.company||"")}</p><p>${esc(d.message)}</p>`})});
  return r.ok?NextResponse.json({ok:true}):NextResponse.json({error:"send"},{status:502});
}

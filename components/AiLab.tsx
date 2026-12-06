"use client";
import { useEffect, useRef, useState } from "react";
import { ai } from "@/data/site";
export default function AiLab(){
  const cv=useRef<HTMLCanvasElement>(null),[a,setA]=useState(0);
  useEffect(()=>{const c=cv.current!,x=c.getContext("2d")!;let raf=0;
    const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
    const fit=()=>{c.width=c.offsetWidth;c.height=c.offsetHeight;};fit();addEventListener("resize",fit);
    const N=Array.from({length:36},()=>({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}));
    const draw=(t:number)=>{x.clearRect(0,0,c.width,c.height);
      N.forEach(n=>{if(!reduce){n.x+=n.vx;n.y+=n.vy;}if(n.x<0||n.x>c.width)n.vx*=-1;if(n.y<0||n.y>c.height)n.vy*=-1;});
      N.forEach((n,i)=>N.slice(i+1).forEach(m=>{const d=Math.hypot(n.x-m.x,n.y-m.y);if(d<150){x.strokeStyle=`rgba(139,61,255,${1-d/150})`;x.beginPath();x.moveTo(n.x,n.y);x.lineTo(m.x,m.y);x.stroke();}}));
      N.forEach(n=>{x.fillStyle="#c6ff1a";x.fillRect(n.x-1.5,n.y-1.5,3,3);});
      const r=30+Math.sin(t/400)*6;x.fillStyle="rgba(198,255,26,.15)";x.beginPath();x.arc(c.width/2,c.height/2,r*2,0,7);x.fill();x.fillStyle="#c6ff1a";x.beginPath();x.arc(c.width/2,c.height/2,r,0,7);x.fill();
      raf=requestAnimationFrame(draw);};
    raf=requestAnimationFrame(draw);return()=>{cancelAnimationFrame(raf);removeEventListener("resize",fit);};},[]);
  return <section id="ai" className="relative overflow-hidden px-6 py-32 md:px-16">
    <canvas ref={cv} aria-hidden className="absolute inset-0 h-full w-full opacity-60"/>
    <div className="relative"><h2 className="font-display text-4xl font-black md:text-7xl">BEYOND TRADITIONAL DEVELOPMENT</h2>
      <p className="mt-3 text-white/60">Exploring how AI can transform digital products.</p>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="flex flex-wrap content-start gap-3">{ai.map((x,i)=><button key={x.t} onClick={()=>setA(i)} className={`rounded-full border px-5 py-3 transition ${a===i?"border-lime bg-lime text-black":"border-white/25 bg-ink/60 backdrop-blur"}`}>{x.t}</button>)}</div>
        <div className="rounded-3xl border border-volt/50 bg-ink/70 p-8 backdrop-blur" aria-live="polite"><h3 className="font-display text-2xl font-bold">{ai[a].t}</h3><p className="mt-3 text-lg text-white/80">{ai[a].d}</p></div>
      </div></div></section>;
}

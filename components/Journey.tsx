"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { journey } from "@/data/site";
gsap.registerPlugin(ScrollTrigger);
export default function Journey(){
  const r=useRef<HTMLElement>(null),[o,setO]=useState(3);
  useEffect(()=>{const c=gsap.context(()=>{
    const p=document.querySelector<SVGPathElement>("#road")!,L=p.getTotalLength();
    gsap.set(p,{strokeDasharray:L,strokeDashoffset:L});
    gsap.timeline({scrollTrigger:{trigger:".road-wrap",start:"top 70%",end:"bottom 40%",scrub:1}})
      .to(p,{strokeDashoffset:0,ease:"none"},0)
      ;
    gsap.utils.toArray<HTMLElement>(".ms").forEach(el=>gsap.from(el,{scale:.5,opacity:0,scrollTrigger:{trigger:el,start:"top 80%"}}));
  },r);return()=>c.revert();},[]);
  return <section id="journey" ref={r} className="px-6 py-32 md:px-16">
    <h2 className="font-display text-4xl font-black md:text-7xl">THE JOURNEY SO FAR</h2>
    <p className="mt-3 text-white/60">Every milestone shaped the developer I am today.</p>
    <div className="road-wrap relative mt-16 grid gap-10 md:grid-cols-4">
      <svg aria-hidden className="absolute left-0 top-10 hidden h-4 w-full md:block" preserveAspectRatio="none" viewBox="0 0 1000 10"><path id="road" d="M0 5 H1000" stroke="#c6ff1a" strokeWidth="4" strokeDasharray="12 8" fill="none"/></svg>
      <div aria-hidden className="absolute bottom-0 left-4 top-0 w-0.5 bg-lime/40 md:hidden"/>
      {journey.map((j,i)=><button key={j.year} onClick={()=>setO(i)} className="ms relative pl-10 text-left md:pl-0 md:pt-20" data-cursor="OPEN">
        <span className={`absolute left-0 top-1 h-9 w-9 rounded-full border-4 border-lime md:left-0 md:top-6 ${o===i?"bg-lime":"bg-ink"}`}/>
        <p className="font-display text-3xl font-black text-volt">{j.year}</p><h3 className="text-lg font-bold">{j.title}</h3>
        <p className={`overflow-hidden text-sm text-white/70 transition-all ${o===i?"mt-2 max-h-48":"max-h-0"}`}>{j.text}</p></button>)}
    </div></section>;
}

"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { me } from "@/data/site";
gsap.registerPlugin(ScrollTrigger);
export default function About(){
  const r=useRef<HTMLElement>(null),n=useRef<HTMLSpanElement>(null),[open,setOpen]=useState<string|null>(null);
  useEffect(()=>{const c=gsap.context(()=>{
    gsap.utils.toArray<HTMLElement>(".blk").forEach((el,i)=>gsap.from(el,{x:[-120,120,0,0][i%4],y:[0,0,100,-100][i%4],opacity:0,scrollTrigger:{trigger:el,start:"top 85%"}}));
    const o={v:0};gsap.to(o,{v:me.yearsExperience,duration:1.6,scrollTrigger:{trigger:n.current,start:"top 85%"},onUpdate:()=>{if(n.current)n.current.textContent=Math.round(o.v)+"+";}});
  },r);return()=>c.revert();},[]);
  return <section id="about" ref={r} className="relative px-6 py-32 md:px-16">
    <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
      <div className="space-y-6"><h2 className="font-display text-4xl font-black md:text-6xl">From idea to production.</h2>
        {me.intro.map(t=><p key={t} className="blk max-w-xl text-lg text-white/75">{t}</p>)}
        <div className="flex flex-wrap gap-2">{me.badges.map((b,i)=><span key={b} className="rounded-full border border-volt/50 px-3 py-1 text-sm" style={{animation:`none`}}>{b}</span>)}</div></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="blk rounded-3xl bg-lime p-6 text-black"><span ref={n} className="font-display text-6xl font-black">0+</span><p>years of experience</p></div>
        <div className="blk rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur"><p className="text-sm text-white/50">Company</p><p className="text-xl font-bold">{me.company}</p><p className="mt-2 text-sm text-white/50">Location</p><p>{me.location}</p></div>
        {Object.keys(me.facts).map(k=><button key={k} onClick={()=>setOpen(open===k?null:k)} data-cursor="OPEN" className="blk rounded-3xl border border-volt/40 bg-volt/10 p-6 text-left transition hover:bg-volt/25"><span className="font-semibold">{k}</span>
          <AnimatePresence>{open===k&&<motion.p initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}} className="overflow-hidden pt-3 text-sm text-white/80">{me.facts[k]}</motion.p>}</AnimatePresence></button>)}
      </div></div></section>;
}

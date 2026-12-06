"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap"; import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { filters, projects, type P } from "@/data/site";
gsap.registerPlugin(ScrollTrigger);
const tilt=(e:React.MouseEvent<HTMLElement>)=>{const b=e.currentTarget.getBoundingClientRect();gsap.to(e.currentTarget,{rotateY:((e.clientX-b.left)/b.width-.5)*14,rotateX:-((e.clientY-b.top)/b.height-.5)*14,transformPerspective:700,duration:.3});};
const reset=(e:React.MouseEvent<HTMLElement>)=>{gsap.to(e.currentTarget,{rotateX:0,rotateY:0});};
export default function Projects(){
  const wrap=useRef<HTMLDivElement>(null),track=useRef<HTMLDivElement>(null);
  const [f,setF]=useState("All"),[sel,setSel]=useState<P|null>(null);
  const feat=projects.filter(p=>p.featured),list=projects.filter(p=>!p.featured&&(f==="All"||p.cat===f));
  useEffect(()=>{const mm=gsap.matchMedia();mm.add("(min-width:768px) and (prefers-reduced-motion:no-preference)",()=>{
    const t=track.current!;gsap.to(t,{x:()=>-(t.scrollWidth-innerWidth),ease:"none",scrollTrigger:{trigger:wrap.current,pin:true,scrub:1,end:()=>"+="+t.scrollWidth,invalidateOnRefresh:true}});});
    return()=>mm.revert();},[]);
  return <section id="projects">
    <div className="px-6 pt-32 md:px-16"><h2 className="font-display text-4xl font-black md:text-7xl">THINGS I&apos;VE BUILT</h2><p className="mt-3 text-white/60">From ideas to real-world digital products.</p></div>
    <div ref={wrap} className="overflow-hidden py-10 md:flex md:h-screen md:items-center">
      <div ref={track} className="flex flex-col gap-6 px-6 md:w-max md:flex-row md:px-16">
        {feat.map((p,i)=><article key={p.name} onClick={()=>setSel(p)} onMouseMove={tilt} onMouseLeave={reset} data-cursor="EXPLORE"
          className="relative flex min-h-[60vh] w-full flex-col justify-end overflow-hidden rounded-[2rem] border border-white/10 p-8 md:w-[70vw]" style={{background:`radial-gradient(circle at ${30+i*25}% 20%, ${["#8b3dff","#c6ff1a55","#38e8ff55"][i]}, #0d0d0d 70%)`}}>
          <p className="text-white/70">{p.type}</p><h3 className="font-display text-4xl font-black md:text-7xl">{p.name}</h3><p className="mt-3 max-w-xl text-white/80">{p.desc}</p></article>)}
      </div></div>
    <div className="px-6 pb-32 md:px-16">
      <div className="mb-8 flex flex-wrap gap-2">{filters.map(k=><button key={k} onClick={()=>setF(k)} className={`rounded-full border px-4 py-1.5 text-sm ${f===k?"border-lime bg-lime text-black":"border-white/20"}`}>{k}</button>)}</div>
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p=><motion.article layout key={p.name} onClick={()=>setSel(p)} onMouseMove={tilt} onMouseLeave={reset} data-cursor="EXPLORE" className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="text-xs text-lime">{p.type}{p.status&&` · ${p.status}`}</p><h3 className="font-display text-xl font-bold">{p.name}</h3><p className="mt-2 text-sm text-white/70">{p.desc}</p></motion.article>)}
      </motion.div></div>
    <AnimatePresence>{sel&&<motion.div initial={{y:"100%"}} animate={{y:0}} exit={{y:"100%"}} transition={{duration:.5,ease:[.7,0,.2,1]}} className="fixed inset-0 z-[80] overflow-auto bg-ink p-8 md:p-20" role="dialog" aria-modal>
      <button onClick={()=>setSel(null)} className="mb-10 rounded-full border border-white/30 px-4 py-2">Close</button>
      <p className="text-lime">{sel.type} · {sel.cat}</p><h3 className="font-display text-5xl font-black md:text-8xl">{sel.name}</h3>
      <p className="mt-6 max-w-2xl text-xl text-white/80">{sel.desc}</p>
      {sel.role&&<><h4 className="mt-8 font-bold">My contribution</h4><p className="max-w-2xl text-white/70">{sel.role}</p></>}
      <p className="mt-6 text-white/50">Status: {sel.status||"Delivered"}</p>
      {sel.url&&<a href={sel.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-semibold text-black">Visit live site <ExternalLink size={16}/></a>}
    </motion.div>}</AnimatePresence></section>;
}

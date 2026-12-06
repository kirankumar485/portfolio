"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { me, nav, navIds } from "@/data/site";
export default function Nav(){
  const [scrolled,setS]=useState(false),[active,setA]=useState("home"),[open,setO]=useState(false);
  useEffect(()=>{
    const f=()=>setS(scrollY>40); addEventListener("scroll",f);
    const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setA(e.target.id)),{rootMargin:"-45% 0px -50% 0px"});
    navIds.forEach(i=>{const el=document.getElementById(i); el&&io.observe(el);});
    return()=>{removeEventListener("scroll",f);io.disconnect();};
  },[]);
  return <>
    <header className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-4 transition-all md:px-10 ${scrolled?"bg-ink/60 backdrop-blur-xl":""}`}>
      <a href="#home" className="font-display text-sm font-bold">KY<span className="text-lime">.</span></a>
      <nav aria-label="Primary" className="hidden gap-7 lg:flex">
        {nav.map((n,i)=><a key={n} href={`#${navIds[i]}`} className="relative text-sm text-white/70 transition hover:text-white">
          {n}{active===navIds[i]&&<motion.span layoutId="u" className="absolute -bottom-1.5 left-0 h-0.5 w-full bg-lime"/>}</a>)}
      </nav>
      <div className="flex items-center gap-4">
        {me.available&&<span className="hidden items-center gap-2 text-xs text-white/70 sm:flex"><span className="h-2 w-2 animate-pulse rounded-full bg-lime"/>Available for work</span>}
        <button aria-label="Menu" className="lg:hidden" onClick={()=>setO(true)}><Menu/></button>
      </div>
    </header>
    <AnimatePresence>{open&&<motion.div initial={{clipPath:"circle(0% at 95% 5%)"}} animate={{clipPath:"circle(150% at 95% 5%)"}} exit={{clipPath:"circle(0% at 95% 5%)"}} transition={{duration:.6,ease:[.7,0,.2,1]}} className="fixed inset-0 z-[60] flex flex-col justify-center gap-5 bg-ink px-8">
      <button aria-label="Close" className="absolute right-6 top-5" onClick={()=>setO(false)}><X/></button>
      {nav.map((n,i)=><a key={n} onClick={()=>setO(false)} href={`#${navIds[i]}`} className="font-display text-3xl">{n}</a>)}
    </motion.div>}</AnimatePresence>
  </>;
}

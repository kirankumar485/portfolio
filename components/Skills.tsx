"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cats, skills } from "@/data/site";
export default function Skills(){
  const [f,setF]=useState("All"),[q,setQ]=useState(""),[sel,setSel]=useState<typeof skills[0]|null>(null);
  const on=(s:typeof skills[0])=>(f==="All"||s.cat===f)&&s.name.toLowerCase().includes(q.toLowerCase());
  return <section id="skills" className="px-6 py-32 md:px-16">
    <h2 className="font-display text-4xl font-black md:text-7xl">MY TECH UNIVERSE</h2>
    <p className="mt-3 text-white/60">Different technologies. One goal. Building great products.</p>
    <div className="my-8 flex flex-wrap items-center gap-2">
      {["All",...Object.keys(cats)].map(k=><button key={k} onClick={()=>setF(k)} className={`rounded-full border px-4 py-1.5 text-sm transition ${f===k?"border-lime bg-lime text-black":"border-white/20 hover:border-white"}`}>{k==="All"?"All":cats[k].label}</button>)}
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search technology" aria-label="Search technology" className="ml-auto rounded-full border border-white/20 bg-transparent px-4 py-1.5 text-sm outline-none focus:border-volt"/></div>
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-8 lg:grid-cols-10" style={{perspective:900}}>
      {skills.map(s=>{const c=cats[s.cat].color,a=on(s);return <motion.button layout key={s.n} onClick={()=>setSel(s)} animate={{opacity:a?1:.15,scale:a?1:.9}}
        whileHover={{scale:1.12,rotateX:-8,rotateY:10,boxShadow:`0 0 28px ${c}88`,zIndex:5}} className="aspect-square rounded-lg border p-1.5 text-left" style={{borderColor:c+"99",background:c+"14"}}>
        <span className="text-[10px] text-white/60">{s.n}</span><span className="block font-display text-xl font-bold leading-none" style={{color:c}}>{s.sym}</span><span className="block truncate text-[10px]">{s.name}</span></motion.button>;})}
    </div>
    <AnimatePresence>{sel&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setSel(null)} className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-6 backdrop-blur">
      <motion.div initial={{scale:.8,rotateY:40}} animate={{scale:1,rotateY:0}} exit={{scale:.8}} onClick={e=>e.stopPropagation()} role="dialog" aria-modal className="w-full max-w-md rounded-3xl border bg-ink p-8" style={{borderColor:cats[sel.cat].color}}>
        <p className="font-display text-6xl font-black" style={{color:cats[sel.cat].color}}>{sel.sym}</p>
        <h3 className="mt-2 text-2xl font-bold">{sel.name}</h3><p className="text-white/50">{cats[sel.cat].label} · No. {sel.n}</p>
        <p className="mt-4 text-white/80">{cats[sel.cat].blurb}</p>
        {/* TODO: add per-technology usage notes + related projects in data/site.ts */}
        <button onClick={()=>setSel(null)} className="mt-6 rounded-full bg-white px-5 py-2 text-black">Close</button></motion.div></motion.div>}</AnimatePresence>
  </section>;
}

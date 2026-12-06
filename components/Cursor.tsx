"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
export default function Cursor(){
  const d=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!matchMedia("(pointer:fine)").matches) return;
    const x=gsap.quickTo(d.current,"x",{duration:.25}),y=gsap.quickTo(d.current,"y",{duration:.25});
    const mv=(e:MouseEvent)=>{x(e.clientX);y(e.clientY);
      const t=(e.target as HTMLElement).closest("[data-cursor]") as HTMLElement|null;
      const l=d.current!.firstChild as HTMLElement; l.textContent=t?.dataset.cursor||"";
      gsap.to(d.current,{scale:t?1:.35,duration:.3});};
    addEventListener("mousemove",mv); return()=>removeEventListener("mousemove",mv);
  },[]);
  return <div ref={d} className="pointer-events-none fixed left-0 top-0 z-[100] hidden h-20 w-20 -ml-10 -mt-10 scale-[.35] items-center justify-center rounded-full bg-lime mix-blend-difference md:flex"><span className="text-[10px] font-bold text-black"/></div>;
}

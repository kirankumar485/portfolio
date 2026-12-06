"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Volume2, VolumeX, ChevronDown } from "lucide-react";
import { me } from "@/data/site";
const split=(t:string)=>t.split("").map((c,i)=><span key={i} className="ch inline-block">{c===" "?"\u00A0":c}</span>);
export default function Hero(){
  const root=useRef<HTMLElement>(null),head=useRef<SVGGElement>(null);
  const [i,setI]=useState(0),[voice,setVoice]=useState(false),[speaking,setSp]=useState(false);
  const next=()=>setI(v=>(v+1)%me.speech.length);
  useEffect(()=>{
    const reduce=matchMedia("(prefers-reduced-motion:reduce)").matches;
    const ctx=gsap.context(()=>{
      if(reduce) return;
      gsap.timeline()
        .from(".ch",{yPercent:110,opacity:0,stagger:.03,duration:.8,ease:"power4.out"})
        .from(".slide",{x:-40,opacity:0,stagger:.12},"-=.3")
        .from(".char",{scale:.6,rotate:-8,opacity:0,duration:1.1,ease:"elastic.out(1,.6)"},"-=.4")
        .from(".bubble",{scale:0,transformOrigin:"0 100%",ease:"back.out(2)"});
      gsap.to(".char",{y:-10,duration:2.4,yoyo:true,repeat:-1,ease:"sine.inOut"});        // breathing/float
      gsap.to(".arm-r",{rotate:-14,transformOrigin:"top",duration:1.6,yoyo:true,repeat:-1,ease:"sine.inOut"});
      gsap.to(".lid",{scaleY:1,transformOrigin:"center",duration:.08,yoyo:true,repeat:1,repeatDelay:3.2,repeatRefresh:true,delay:2,onRepeat(){}}); 
      gsap.to(".dot",{y:"-=30",x:"+=12",duration:()=>gsap.utils.random(4,8),repeat:-1,yoyo:true,stagger:.2,ease:"sine.inOut"});
      const mv=(e:MouseEvent)=>{const r=root.current!.getBoundingClientRect();
        gsap.to(head.current,{rotate:((e.clientX-r.width*.75)/r.width)*14,x:((e.clientX-r.width*.75)/r.width)*10,duration:.6});};
      addEventListener("mousemove",mv); return()=>removeEventListener("mousemove",mv);
    },root);
    return()=>ctx.revert();
  },[]);
  useEffect(()=>{const t=setInterval(next,5500);return()=>clearInterval(t);},[]);
  useEffect(()=>{ if(!voice||!("speechSynthesis" in window)) return;
    speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(me.speech[i]); u.volume=.6;
    u.onstart=()=>setSp(true); u.onend=()=>setSp(false); speechSynthesis.speak(u);},[i,voice]);
  const intro=()=>{setVoice(true);setI(0);};
  return <section id="home" ref={root} className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24 md:px-16">
    <div aria-hidden className="absolute inset-0">{Array.from({length:24}).map((_,k)=><i key={k} className="dot absolute h-1.5 w-1.5 rounded-full" style={{left:`${(k*37)%100}%`,top:`${(k*53)%100}%`,background:k%2?"#c6ff1a":"#8b3dff",opacity:.6}}/>)}
      <div className="absolute -right-40 top-1/4 h-[500px] w-[500px] rounded-full bg-volt/30 blur-[140px]"/></div>
    <div className="relative z-10 grid w-full items-center gap-10 lg:grid-cols-2">
      <div>
        <p className="slide mb-3 text-white/60">Hello, I&apos;m</p>
        <h1 className="overflow-hidden font-display text-5xl font-black leading-[1.05] sm:text-7xl xl:text-8xl" aria-label={me.name}><span className="block overflow-hidden">{split("KIRAN")}</span><span className="block overflow-hidden text-lime">{split("YADAV")}</span></h1>
        <p className="slide mt-6 text-xl font-semibold">{me.role}</p>
        <p className="slide text-white/60">{me.sub}</p>
        <p className="slide mt-4 max-w-md text-white/80">{me.tagline}</p>
        <div className="slide mt-8 flex flex-wrap gap-3">
          <a href="#projects" data-cursor="GO" className="rounded-full bg-lime px-6 py-3 font-semibold text-black transition hover:scale-105">Explore my work</a>
          <a href="#contact" className="rounded-full border border-white/30 px-6 py-3 transition hover:border-volt hover:bg-volt/20">Let&apos;s connect</a></div>
        <p className="slide mt-6 flex items-center gap-2 text-sm text-white/60"><span className="h-2 w-2 animate-pulse rounded-full bg-lime"/>Available for work · {me.location}</p>
      </div>
      <div className="relative mx-auto w-full max-w-md">
        <button onClick={next} aria-live="polite" className="bubble absolute -top-2 left-0 z-10 max-w-[260px] rounded-2xl rounded-bl-none border border-white/15 bg-white/10 p-4 text-left text-sm backdrop-blur-md sm:left-4">
          {me.speech[i]}<span className={`ml-2 inline-block h-2 w-2 rounded-full ${speaking?"animate-ping bg-lime":"bg-white/30"}`}/></button>
        <button aria-label="Meet Kiran’s assistant" onClick={intro} data-cursor="HI" className="char block w-full pt-16">
          <svg viewBox="0 0 300 380" className="w-full">
            <defs><linearGradient id="sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#8b3dff"/><stop offset="1" stopColor="#3b1a8a"/></linearGradient></defs>
            <path d="M60 380 Q60 250 150 240 Q240 250 240 380Z" fill="url(#sh)"/>
            <path d="M130 240 L150 285 L170 240Z" fill="#c6ff1a"/>
            <g className="arm-r"><rect x="226" y="262" width="26" height="90" rx="13" fill="#6a2bd0"/><circle cx="239" cy="356" r="15" fill="#e0ac84"/></g>
            <rect x="48" y="262" width="26" height="90" rx="13" fill="#6a2bd0"/><circle cx="61" cy="356" r="15" fill="#e0ac84"/>
            <rect x="132" y="205" width="36" height="44" rx="14" fill="#c98f68"/>
            <g ref={head} style={{transformOrigin:"150px 200px"}}>
              <rect x="95" y="80" width="110" height="130" rx="52" fill="#e0ac84"/>
              <path d="M92 120 Q95 60 150 62 Q208 60 208 120 Q190 88 150 92 Q110 88 92 120Z" fill="#171717"/>
              <circle cx="125" cy="148" r="7" fill="#111"/><circle cx="175" cy="148" r="7" fill="#111"/>
              <rect className="lid" x="116" y="140" width="18" height="18" fill="#e0ac84" style={{transform:"scaleY(0)"}}/>
              <rect className="lid" x="166" y="140" width="18" height="18" fill="#e0ac84" style={{transform:"scaleY(0)"}}/>
              <path d="M130 182 Q150 198 170 182" stroke="#7a3b2a" strokeWidth="4" fill="none" strokeLinecap="round"/>
            </g>
          </svg></button>
        <button onClick={()=>{setVoice(v=>!v);speechSynthesis?.cancel();}} aria-pressed={voice} className="absolute bottom-4 right-2 rounded-full border border-white/20 p-2">{voice?<Volume2 size={18}/>:<VolumeX size={18}/>}<span className="sr-only">Toggle voice</span></button>
      </div>
    </div>
    <ChevronDown className="absolute bottom-6 left-1/2 animate-bounce text-white/50"/>
  </section>;
}

"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { me } from "@/data/site";
type F={name:string;email:string;company?:string;subject:string;message:string;website?:string};
const Field=({l,err,children}:{l:string;err?:string;children:React.ReactNode})=><label className="relative block">{children}<span className="pointer-events-none absolute left-4 top-4 origin-left text-white/50 transition peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-lime peer-[:not(:placeholder-shown)]:-translate-y-3 peer-[:not(:placeholder-shown)]:scale-75">{l}</span>{err&&<span role="alert" className="text-xs text-pink-400">{err}</span>}</label>;
const cls="peer w-full rounded-xl border border-white/20 bg-white/5 px-4 pb-2 pt-6 outline-none transition focus:border-lime";
export default function Contact(){
  const {register,handleSubmit,reset,formState:{errors,isSubmitting}}=useForm<F>();
  const [st,setSt]=useState<"idle"|"ok"|"err">("idle");
  const send=async(d:F)=>{setSt("idle");try{const r=await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d)});if(!r.ok)throw 0;setSt("ok");reset();}catch{setSt("err");}};
  return <section id="contact" className="px-6 py-32 md:px-16">
    <h2 className="max-w-4xl font-display text-4xl font-black md:text-7xl">LET&apos;S CREATE SOMETHING IMPACTFUL.</h2>
    <p className="mt-3 text-white/60">Have an idea, a project or an interesting opportunity? Let&apos;s talk.</p>
    <form onSubmit={handleSubmit(send)} noValidate className="mt-10 grid max-w-3xl gap-4 sm:grid-cols-2">
      <input {...register("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden"/>
      <Field l="Name" err={errors.name&&"Enter your name"}><input placeholder=" " className={cls} {...register("name",{required:true})}/></Field>
      <Field l="Email" err={errors.email&&"Enter a valid email"}><input type="email" placeholder=" " className={cls} {...register("email",{required:true,pattern:/^\S+@\S+\.\S+$/})}/></Field>
      <Field l="Company (optional)"><input placeholder=" " className={cls} {...register("company")}/></Field>
      <Field l="Subject" err={errors.subject&&"Add a subject"}><input placeholder=" " className={cls} {...register("subject",{required:true})}/></Field>
      <div className="sm:col-span-2"><Field l="Message" err={errors.message&&"Write at least 10 characters"}><textarea rows={5} placeholder=" " className={cls} {...register("message",{required:true,minLength:10})}/></Field></div>
      <div className="flex flex-wrap gap-3 sm:col-span-2">
        <button disabled={isSubmitting} className="rounded-full bg-lime px-6 py-3 font-semibold text-black disabled:opacity-50">{isSubmitting?"Sending…":"Send message"}</button>
        <a href={me.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-6 py-3">Connect on LinkedIn</a>
        <a href={`mailto:${me.email}`} className="rounded-full border border-white/30 px-6 py-3">Email me</a></div>
      {st==="ok"&&<motion.p initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}} className="text-lime sm:col-span-2">Message sent. I&apos;ll reply soon.</motion.p>}
      {st==="err"&&<p role="alert" className="text-pink-400 sm:col-span-2">Message not sent. Try again or email me directly.</p>}
    </form>
    <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
      <div><p className="font-bold">{me.name}</p><p className="text-sm text-white/60">{me.role} | Full Stack Developer</p></div>
      <div className="flex gap-4"><a aria-label="LinkedIn" href={me.linkedin}><Linkedin/></a><a aria-label="GitHub" href={me.github}><Github/></a><a aria-label="Email" href={`mailto:${me.email}`}><Mail/></a></div></footer>
  </section>;
}

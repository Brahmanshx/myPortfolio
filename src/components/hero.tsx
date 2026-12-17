"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Code2, Link as LinkIcon, MapPin } from "lucide-react";
import { portfolio } from "@/config/portfolio";

export function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : { opacity: 0, y: 16 };
  return (
    <section id="home" className="relative overflow-hidden border-b border-border pt-28 pb-16 md:min-h-[720px] md:pb-24">
      <div className="hero-grid absolute inset-0" />
      <div className="container-shell relative grid items-center gap-12 md:grid-cols-[1.25fr_.75fr]">
        <motion.div initial={initial} animate={reduce ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="availability"><span /> Available for internships & opportunities</div>
          <p className="mt-7 font-mono text-xs uppercase tracking-[0.22em] text-accent">Hi, I&apos;m {portfolio.name}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl md:text-[5.2rem]">
            I build software that <span className="text-muted">solves real problems.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted">{portfolio.heroDescription}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a className="primary-button" href="#projects">View projects <ArrowDownRight size={17} /></a>
            <a className="secondary-button" href={portfolio.resumeUrl} download>Download resume</a>
          </div>
          <div className="mt-8 flex items-center gap-5 text-sm text-muted">
            <a className="social-link" href={portfolio.github} target="_blank" rel="noreferrer"><Code2 size={17} /> GitHub</a>
            <a className="social-link" href={portfolio.linkedin} target="_blank" rel="noreferrer"><LinkIcon size={17} /> LinkedIn</a>
            <span className="hidden items-center gap-1.5 sm:flex"><MapPin size={15} /> India</span>
          </div>
        </motion.div>
        <motion.div className="terminal-card" initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={reduce ? undefined : { opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <div className="terminal-bar"><div className="flex gap-1.5"><i /><i /><i /></div><span>developer.js</span><b>⌘</b></div>
          <pre aria-label="Developer profile code"><code>{`const developer = {
  name: "Brahmansh Rathore",
  role: "Software Developer",
  focus: ["Backend", "Full Stack"],
  learning: ["System Design", "Next.js"],
  openToWork: true
};`}</code></pre>
        </motion.div>
      </div>
    </section>
  );
}

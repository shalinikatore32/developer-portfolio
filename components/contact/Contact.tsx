"use client";

import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

function GlowingInput({ textarea = false, ...props }: any) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const spotlight = useMotionTemplate`radial-gradient(250px circle at ${mouseX}px ${mouseY}px, rgba(var(--hero-via), 0.8), transparent 80%)`;

  return (
    <div 
      className="relative w-full group rounded-[22px]"
      onMouseMove={(e) => {
        const bounds = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - bounds.left);
        mouseY.set(e.clientY - bounds.top);
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        className="absolute -inset-[2px] rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100 pointer-events-none z-0"
        style={{ background: spotlight }}
      />
      <div className="relative z-10 bg-background/80 backdrop-blur-md rounded-[22px] p-[1px] h-full w-full">
         {textarea ? (
           <textarea {...props} className={"w-full min-h-36 rounded-[20px] bg-card/60 backdrop-blur-xl border border-white/5 outline-none p-4 text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary/50 transition-all " + (props.className || "")} />
         ) : (
           <input {...props} className={"w-full h-14 rounded-[20px] bg-card/60 backdrop-blur-xl border border-white/5 outline-none px-4 text-foreground placeholder:text-muted-foreground focus:ring-1 focus:ring-primary/50 transition-all " + (props.className || "")} />
         )}
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(var(--hero-via),0.08),transparent_24%),radial-gradient(circle_at_80%_80%,rgba(var(--hero-to),0.08),transparent_22%)]" />

      <div className="section-shell">
        <div className="relative p-[1px] rounded-[38px] overflow-hidden group">
          {/* Animated Magic Border for the whole contact section */}
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg_at_50%_50%,rgba(var(--hero-from),0.2)_0deg,transparent_60deg,rgba(var(--hero-via),0.8)_180deg,transparent_240deg,rgba(var(--hero-to),0.2)_360deg)] animate-[spin_6s_linear_infinite] opacity-50 dark:opacity-100" />
          
          <div className="relative glass-panel rounded-[36px] bg-card/90 dark:bg-black/60 backdrop-blur-3xl overflow-hidden shadow-2xl z-10 grid lg:grid-cols-[0.9fr_1.1fr]">
            
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="border-b border-border/40 p-8 sm:p-12 lg:border-b-0 lg:border-r relative overflow-hidden flex flex-col justify-center"
            >
              {/* Decorative elements */}
              <div className="absolute -left-10 top-10 h-32 w-32 rounded-full bg-primary/20 blur-3xl" />
              <div className="absolute right-10 bottom-10 h-32 w-32 rounded-full bg-fuchsia-500/10 blur-3xl" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary bg-primary/10 rounded-full mb-6 border border-primary/20">
                  <Sparkles className="size-3" />
                  Contact
                </div>
                
                <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-left text-foreground">
                  Let&apos;s build something <br />
                  <span className="bg-[linear-gradient(135deg,rgb(var(--hero-from)),rgb(var(--hero-via)),rgb(var(--hero-to)))] bg-clip-text text-transparent italic">extraordinary.</span>
                </h2>
                <p className="section-copy mt-6 max-w-sm">
                  Whether you need a scalable backend system like FastAPI, a responsive Next.js frontend, or engineering help on an AI-driven vision platform, I&apos;m ready to dive in.
                </p>

                <div className="mt-12 space-y-4">
                  <div className="rounded-[24px] bg-background/40 border border-white/5 p-5 backdrop-blur-sm transition-colors hover:bg-white/5">
                    <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground font-semibold">
                      Direct Email
                    </p>
                    <a href="mailto:shalinikatore32@gmail.com" className="mt-2 text-lg font-medium text-foreground hover:text-primary transition-colors block">
                      shalinikatore32@gmail.com
                    </a>
                  </div>
                  <div className="rounded-[24px] bg-background/40 border border-white/5 p-5 backdrop-blur-sm transition-colors hover:bg-white/5">
                    <p className="text-xs uppercase tracking-[0.24em] text-muted-foreground font-semibold">
                      Current Status
                    </p>
                    <div className="mt-2 text-base font-medium text-foreground flex items-center gap-2">
                      <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                      </span>
                      Available for new roles
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="p-8 sm:p-12 relative flex items-center bg-gradient-to-br from-white/5 to-transparent dark:from-white/[0.02]"
            >
              <form className="space-y-6 w-full relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <GlowingInput placeholder="First Name" />
                  <GlowingInput placeholder="Last Name" />
                </div>
                <GlowingInput type="email" placeholder="Email Address" />
                <GlowingInput textarea={true} placeholder="Tell me about your project, timeline, and goals..." />
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button className="w-full h-14 rounded-[20px] bg-[linear-gradient(135deg,rgb(var(--hero-from)/0.96),rgb(var(--hero-via)/0.92),rgb(var(--hero-to)/0.92))] px-6 text-white shadow-xl shadow-fuchsia-500/20 text-base font-semibold border-none group">
                    Send Message
                    <Send className="size-4 ml-2 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </Button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

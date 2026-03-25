"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { experienceData } from "@/data/portfolio";
import TypingAnimation from "@/components/ui/typing-animation";

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const lineHeight = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(var(--hero-to),0.05),transparent_25%),radial-gradient(circle_at_80%_20%,rgba(var(--hero-via),0.08),transparent_20%)]" />

      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary drop-shadow-sm">
            Experience
          </p>
          <TypingAnimation 
            text="Hands-on product work across real-world teams and shipping environments."
            className="section-title"
          />
        </motion.div>

        <div className="relative mx-auto max-w-4xl" ref={containerRef}>
          {/* Static Background Line */}
          <div className="absolute left-5 top-0 h-full w-px bg-border/40 sm:left-1/2 sm:-translate-x-1/2" />
          
          {/* Animated Scroll Line */}
          <motion.div 
            style={{ scaleY: lineHeight, transformOrigin: 'top' }}
            className="absolute left-5 top-0 h-full w-1 bg-[linear-gradient(to_bottom,rgb(244,114,182),rgb(168,85,247),rgb(99,246,255))] blur-[1px] sm:left-1/2 sm:-translate-x-1/2 rounded-full" 
          />
          <motion.div 
            style={{ scaleY: lineHeight, transformOrigin: 'top' }}
            className="absolute left-5 top-0 h-full w-px bg-[linear-gradient(to_bottom,rgb(244,114,182),rgb(168,85,247),rgb(99,246,255))] sm:left-1/2 sm:-translate-x-1/2 shadow-[0_0_15px_rgba(168,85,247,0.7)]" 
          />

          <div className="space-y-12">
            {experienceData.map((item, index) => (
              <div
                key={item.role}
                className={`content-area relative sm:flex ${
                  index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
                }`}
              >
                {/* Glowing Node */}
                <motion.div 
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: 0.2, type: 'spring' }}
                  className="absolute left-[1.15rem] top-8 z-10 size-4 -translate-x-1/2 rounded-full border-4 border-background bg-primary shadow-[0_0_20px_10px_rgba(var(--hero-via),0.2)] sm:left-1/2" 
                />
                
                <motion.div 
                  initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.6, type: 'spring', bounce: 0.3 }}
                  whileHover={{ scale: 1.02 }}
                  className="pl-14 sm:w-[calc(50%-2rem)] sm:pl-0 pt-2 cursor-default"
                >
                  <div className="glass-panel overflow-hidden rounded-[30px] p-6 relative group border border-white/20 dark:border-white/10 dark:hover:border-primary/40 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between relative z-10">
                      <div>
                        <p className="text-xl font-bold tracking-tight text-foreground bg-clip-text">
                          {item.role}
                        </p>
                        <p className="mt-1 text-sm font-medium text-primary">
                          {item.company}
                        </p>
                      </div>
                      <div className="flex flex-col gap-2 lg:items-end">
                        <span className="text-sm font-medium text-muted-foreground bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full w-fit">
                          {item.year}
                        </span>
                        <span className="rounded-full bg-primary/10 text-primary border border-primary/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] w-fit">
                          {item.type}
                        </span>
                      </div>
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-muted-foreground relative z-10">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

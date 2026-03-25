"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutData } from "@/data/portfolio";
import TypingAnimation from "@/components/ui/typing-animation";

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_left,rgba(var(--hero-to),0.12),transparent_25%),radial-gradient(circle_at_80%_30%,rgba(var(--hero-via),0.1),transparent_22%)]" />

      <div className="section-shell grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="relative mx-auto w-full max-w-[520px]"
        >
          <div className="glass-panel overflow-hidden rounded-[34px] p-3">
            <div className="relative overflow-hidden rounded-[28px]">
              <Image
                src="/about.png"
                alt="Developer portrait"
                width={820}
                height={960}
                className="h-[480px] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 to-transparent px-6 pb-6 pt-16 text-white">
                <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                  Developer profile
                </p>
                <p className="mt-2 text-lg font-medium">
                  Full stack engineering with a strong product eye
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            About me
          </p>
          <TypingAnimation 
            text="I care about the structure behind the screen as much as the polish on it."
            className="section-title"
          />

          <div className="mt-6 space-y-5 text-base leading-8 text-muted-foreground">
            {aboutData.summary.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {aboutData.stats.map((item) => (
              <div key={item.label} className="glass-panel rounded-[28px] p-5">
                <p className="text-3xl font-semibold text-foreground">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

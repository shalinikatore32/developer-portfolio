"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import HeroScene from "./HeroScene";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalInfo, heroData } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-16 pt-32 sm:pb-24 sm:pt-40"
    >
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top_left,rgba(var(--hero-from),0.16),transparent_28%),radial-gradient(circle_at_80%_20%,rgba(var(--hero-via),0.18),transparent_28%),radial-gradient(circle_at_70%_70%,rgba(var(--hero-to),0.16),transparent_24%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(var(--grid-color),0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--grid-color),0.05)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40 dark:opacity-15" />

      <div className="section-shell">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="glass-panel inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-foreground/90"
            >
              <Sparkles className="size-4 text-primary" />
              Available for freelance and full-time opportunities
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-8 max-w-4xl text-4xl font-semibold tracking-[-0.06em] text-foreground sm:text-6xl lg:text-7xl"
            >
              I design and build
              <span className="block bg-[linear-gradient(135deg,rgb(var(--hero-from)),rgb(var(--hero-via)),rgb(var(--hero-to)))] bg-clip-text text-transparent">
                premium digital experiences
              </span>
              that feel fast, polished, and alive.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="section-copy mt-6 max-w-2xl"
            >
              I&apos;m {personalInfo.name}, a {personalInfo.title.toLowerCase()} who turns ambitious
              product ideas into elegant interfaces, reliable APIs, and
              responsive user experiences with Next.js, React, and backend
              systems that scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-10 flex flex-col gap-4 sm:flex-row"
            >
              <Button
                asChild
                className="h-12 rounded-full bg-[linear-gradient(135deg,rgb(var(--hero-from)/0.96),rgb(var(--hero-via)/0.92),rgb(var(--hero-to)/0.92))] px-6 text-white shadow-xl shadow-sky-500/20"
              >
                <Link href="#projects">
                  View Projects
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="glass-panel h-12 rounded-full px-6"
              >
                <Link href="#contact">
                  Contact Me
                  <MessageSquare className="size-4" />
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-10 grid gap-3 sm:grid-cols-3"
            >
              {heroData.stats.map((item) => (
                <div
                  key={item.label}
                  className="glass-panel rounded-3xl px-5 py-4"
                >
                  <p className="text-2xl font-semibold text-foreground">
                    {item.value}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="relative mx-auto w-full max-w-[560px]"
          >
            <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-cyan-400/30 blur-3xl dark:bg-cyan-300/20" />
            <div className="absolute -right-4 bottom-20 h-28 w-28 rounded-full bg-fuchsia-400/30 blur-3xl dark:bg-fuchsia-300/20" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-panel relative overflow-hidden rounded-[36px] p-4"
            >
              <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.22),transparent_38%,rgba(255,255,255,0.08))] dark:bg-[linear-gradient(140deg,rgba(255,255,255,0.08),transparent_38%,rgba(255,255,255,0.04))]" />
              <div className="relative rounded-[28px] border border-white/40 bg-slate-950/90 p-3 shadow-2xl shadow-slate-950/30 dark:border-white/10">
                <div className="mb-3 flex items-center gap-2 px-3 pt-2">
                  <span className="size-2.5 rounded-full bg-rose-400" />
                  <span className="size-2.5 rounded-full bg-amber-400" />
                  <span className="size-2.5 rounded-full bg-emerald-400" />
                </div>

                <div className="overflow-hidden rounded-[22px] border border-white/10 relative h-[440px] w-full sm:h-[520px] bg-slate-900/50">
                  <HeroScene />
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="glass-panel absolute -left-2 top-10 hidden max-w-[240px] rounded-[28px] p-4 sm:block"
            >
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                What I bring
              </p>
              <ul className="mt-3 space-y-2 text-sm text-foreground/90">
                {heroData.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 size-2 rounded-full bg-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="glass-panel absolute -bottom-6 right-0 rounded-[28px] p-4 sm:p-5"
            >
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
                Signature
              </p>
              <p className="mt-2 max-w-[220px] text-sm leading-6 text-foreground/90">
                Clean systems, expressive interfaces, and delightful details
                that raise perceived quality.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

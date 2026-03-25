"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type Project = {
  title: string;
  description: string;
  image: string;
  stack: string[];
  github: string;
  demo: string;
  outcome: string;
  accent: string;
};

export default function ProjectCard({ project, large = false }: { project: Project, large?: boolean }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Normalized 0 to 1 values for 3D tilt
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);

  const rotateX = useTransform(y, [0, 1], [7, -7]);
  const rotateY = useTransform(x, [0, 1], [-7, 7]);

  const springRotateX = useSpring(rotateX, { stiffness: 400, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 400, damping: 30 });

  const [hovered, setHovered] = useState(false);

  const spotlight = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.15), transparent 70%)`;

  return (
    <motion.article
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        const mX = event.clientX - rect.left;
        const mY = event.clientY - rect.top;
        
        mouseX.set(mX);
        mouseY.set(mY);
        x.set(mX / rect.width);
        y.set(mY / rect.height);
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => {
        setHovered(false);
        x.set(0.5);
        y.set(0.5);
      }}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
      className="group relative h-full overflow-hidden rounded-[30px] border border-border/60 bg-card/80 p-2 shadow-[0_18px_60px_-32px_rgba(15,23,42,0.45)] backdrop-blur-xl"
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight, opacity: hovered ? 1 : 0 }}
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300 rounded-[30px] overflow-hidden"
      />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.9),rgba(255,255,255,0.72))] dark:bg-[linear-gradient(180deg,rgba(15,23,42,0.9),rgba(15,23,42,0.72))]">
        <motion.div 
           className={`relative overflow-hidden rounded-b-[26px] bg-gradient-to-br ${project.accent}`}
           style={{ translateZ: 20 }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.4),transparent_30%)]" />
          <div className="absolute right-4 top-4 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em] text-white/90 backdrop-blur z-20">
            {project.outcome}
          </div>

          <motion.div
            animate={{ scale: hovered ? 1.05 : 1 }}
            transition={{ duration: 0.45 }}
            className={`w-full ${large ? 'h-72 sm:h-96' : 'h-60'} overflow-hidden relative`}
          >
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover mix-blend-luminosity opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
          </motion.div>

          <motion.div
            animate={{ y: hovered ? 0 : 12, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent px-6 pb-6 pt-24 text-white"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium opacity-90">Interaction-rich UI</span>
              <ArrowUpRight className="size-5" />
            </div>
          </motion.div>
        </motion.div>

        <motion.div className="flex flex-1 flex-col p-6 sm:p-8" style={{ translateZ: 30 }}>
          <div className="flex items-center justify-between gap-3">
            <h3 className={`font-semibold tracking-[-0.03em] text-foreground ${large ? 'text-3xl' : 'text-2xl'}`}>
              {project.title}
            </h3>
          </div>

          <p className={`mt-4 leading-7 text-muted-foreground ${large ? 'text-base lg:w-3/4' : 'text-sm'}`}>
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
               <Badge
                 key={tech}
                 variant="secondary"
                 className="rounded-full border border-border/70 bg-background/50 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-foreground/80 shadow-sm"
               >
                 {tech}
               </Badge>
            ))}
          </div>

          <div className="mt-auto pt-8">
            <div className="flex items-center justify-between border-t border-border/60 pt-5">
              <Link
                href={project.github}
                target="_blank"
                className="inline-flex items-center justify-center w-full gap-2 rounded-[18px] bg-foreground px-4 py-3 sm:py-3.5 text-sm font-semibold text-background transition hover:scale-[1.02] shadow-md hover:shadow-xl hover:shadow-foreground/10"
              >
                <Github className="size-5" />
                View Repository
                <ArrowUpRight className="size-4 ml-1 opacity-70" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}

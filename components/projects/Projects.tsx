"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import TypingAnimation from "@/components/ui/typing-animation";
import { projectsData } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_20%_20%,rgba(var(--hero-via),0.12),transparent_22%),radial-gradient(circle_at_80%_70%,rgba(var(--hero-to),0.12),transparent_22%)]" />

      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-18"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Selected work
          </p>
          <TypingAnimation 
            text="Product-minded builds with sharp visuals and strong systems."
            className="section-title"
          />
          <p className="section-copy mt-6">
            Each project blends technical depth with interaction design,
            performance, and the kind of polish that makes a portfolio feel
            intentional instead of templated.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {projectsData.map((project, index) => {
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="col-span-1"
              >
                <ProjectCard project={project} large={false} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

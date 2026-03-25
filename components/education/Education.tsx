"use client";

import { motion } from "framer-motion";
import { educationData } from "@/data/portfolio";
import TypingAnimation from "@/components/ui/typing-animation";

export default function Education() {
  return (
    <section id="education" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_30%,rgba(var(--hero-from),0.1),transparent_22%),radial-gradient(circle_at_80%_80%,rgba(var(--hero-to),0.1),transparent_22%)]" />

      <div className="section-shell">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Education
          </p>
          <TypingAnimation 
            text="Formal foundations that support practical, production-focused work."
            className="section-title"
          />
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-6">
          {educationData.map((item, index) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="glass-panel rounded-[32px] p-7 sm:p-8"
            >
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xl font-semibold text-foreground sm:text-2xl">
                    {item.degree}
                  </p>
                  <p className="mt-2 text-sm font-medium text-primary">
                    {item.school}
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:items-end">
                  <span className="text-sm text-muted-foreground">
                    {item.year}
                  </span>
                  <span className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background">
                    {item.grade}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { FaDocker, FaGitAlt, FaNodeJs, FaReact, FaPython, FaJava } from "react-icons/fa";
import {
  SiExpress,
  SiFastapi,
  SiFirebase,
  SiMongodb,
  SiNextdotjs,
  SiPostman,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiJavascript,
  SiPostgresql
} from "react-icons/si";
import TypingAnimation from "@/components/ui/typing-animation";

const skills = [
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "JavaScript", icon: <SiJavascript /> },
  { name: "Tailwind CSS", icon: <SiTailwindcss /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "FastAPI", icon: <SiFastapi /> },
  { name: "Python", icon: <FaPython /> },
  { name: "Java", icon: <FaJava /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "PostgreSQL", icon: <SiPostgresql /> },
  { name: "Redis", icon: <SiRedis /> },
  { name: "Docker", icon: <FaDocker /> },
  { name: "Firebase", icon: <SiFirebase /> },
  { name: "Git", icon: <FaGitAlt /> },
  { name: "Postman", icon: <SiPostman /> },
];

export default function Skills() {
  const marqueeVariants = {
    animate: {
      x: ["0%", "-50%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop" as const,
          duration: 25,
          ease: "linear" as const,
        },
      },
    },
  };

  const marqueeVariantsReverse = {
    animate: {
      x: ["-50%", "0%"],
      transition: {
        x: {
          repeat: Infinity,
          repeatType: "loop" as const,
          duration: 35,
          ease: "linear" as const,
        },
      },
    },
  };

  // Duplicate the skills to create a seamless infinite loop
  const duplicatedSkills = [...skills, ...skills];
  
  // Split into two rows for visual interest
  const row1 = duplicatedSkills.slice(0, 18);
  const row2 = duplicatedSkills.slice(18);

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32 bg-black/5 dark:bg-white/[0.02]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(var(--hero-from),0.05),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(var(--hero-via),0.05),transparent_24%)]" />

      <div className="section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.28em] text-primary">
            Toolkit & Competencies
          </p>
          <TypingAnimation 
            text="A modern stack tailored for high-performance builds."
            className="section-title"
          />
        </motion.div>
      </div>

      {/* Marquee Wrapper */}
      <div className="relative flex flex-col gap-8 overflow-hidden w-full">
        {/* Left and Right fades for infinite scrolling illusion */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Row 1 */}
        <div className="flex w-[200%] md:w-max">
          <motion.div
            variants={marqueeVariants}
            animate="animate"
            className="flex gap-4 sm:gap-6 px-3"
          >
            {row1.map((skill, index) => (
              <div
                key={`${skill.name}-row1-${index}`}
                className="group flex flex-col items-center justify-center gap-3 rounded-[24px] bg-card border border-white/10 p-5 shadow-sm backdrop-blur-md min-w-[120px] transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-lg hover:-translate-y-2 cursor-pointer"
              >
                <span className="text-4xl text-primary opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                  {skill.icon}
                </span>
                <span className="text-sm font-medium text-foreground tracking-wide">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Row 2 */}
        <div className="flex w-[200%] md:w-max">
          <motion.div
            variants={marqueeVariantsReverse}
            animate="animate"
            className="flex gap-4 sm:gap-6 px-3"
          >
            {row2.map((skill, index) => (
              <div
                key={`${skill.name}-row2-${index}`}
                className="group flex flex-col items-center justify-center gap-3 rounded-[24px] bg-card border border-white/10 p-5 shadow-sm backdrop-blur-md min-w-[120px] transition-all duration-300 hover:scale-110 hover:border-fuchsia-500/50 hover:shadow-lg hover:-translate-y-2 cursor-pointer"
              >
                <span className="text-4xl text-fuchsia-500 opacity-80 transition-opacity duration-300 group-hover:opacity-100">
                  {skill.icon}
                </span>
                <span className="text-sm font-medium text-foreground tracking-wide">
                  {skill.name}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

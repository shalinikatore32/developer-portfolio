"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { personalInfo } from "@/data/portfolio";

const links = ["Home", "Projects", "Skills", "Experience", "Education", "Contact"];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden pb-10 pt-8">
      <div className="section-shell">
        <div className="glass-panel rounded-[36px] px-6 py-10 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-primary">
                {personalInfo.name}
              </p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-foreground">
                Building full stack products with clarity, speed, and premium
                interaction design.
              </h3>
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-muted-foreground">
                Navigate
              </p>
              <div className="mt-5 flex flex-col gap-3">
                {links.map((item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.28em] text-muted-foreground">
                Connect
              </p>
              <div className="mt-5 flex gap-3">
                {[
                  {
                    icon: <FaGithub />,
                    href: personalInfo.github,
                  },
                  {
                    icon: <FaLinkedin />,
                    href: personalInfo.linkedin,
                  },
                  {
                    icon: <FaEnvelope />,
                    href: `mailto:${personalInfo.email}`,
                  },
                ].map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    target="_blank"
                    whileHover={{ y: -4, scale: 1.04 }}
                    className="flex size-11 items-center justify-center rounded-full border border-border/70 bg-background/70 text-foreground transition"
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </div>
              <p className="mt-5 text-sm text-muted-foreground">
                {personalInfo.email}
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-border/60 pt-6 text-sm text-muted-foreground">
            © {new Date().getFullYear()} {personalInfo.name}. Built with React,
            Tailwind CSS, shadcn/ui, and Framer Motion.
          </div>
        </div>
      </div>
    </footer>
  );
}

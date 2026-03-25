"use client";

import { motion, Variants } from "framer-motion";

interface TypingAnimationProps {
  text: string;
  className?: string;
  delay?: number;
}

export default function TypingAnimation({
  text,
  className = "",
  delay = 0,
}: TypingAnimationProps) {
  const characters = text.split("");

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.02,
        delayChildren: delay,
      },
    },
  };

  const child: Variants = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 10,
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={className}
      aria-label={text}
    >
      {characters.map((char, index) => (
        <motion.span variants={child} key={index} className="inline-block" aria-hidden="true">
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
}

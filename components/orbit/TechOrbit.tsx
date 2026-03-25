"use client";

import { motion } from "framer-motion";
import { Avatar } from "@/components/ui/avatar";
import { FaReact, FaNodeJs, FaGitAlt } from "react-icons/fa";
import { SiNextdotjs, SiMongodb, SiTailwindcss } from "react-icons/si";

const tech = [
  { icon: <FaReact />, color: "text-cyan-400" },
  { icon: <SiNextdotjs />, color: "text-white" },
  { icon: <FaNodeJs />, color: "text-green-500" },
  { icon: <SiMongodb />, color: "text-green-400" },
  { icon: <SiTailwindcss />, color: "text-sky-400" },
  { icon: <FaGitAlt />, color: "text-orange-500" },
];

export default function TechOrbit() {
  return (
    <div className="relative w-[320px] h-[320px] flex items-center justify-center">
      {/* Glow Ring */}
      <div className="absolute w-[260px] h-[260px] rounded-full border border-white/10" />

      {/* Center Avatar */}

      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 3 }}
      >
        <Avatar className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 text-3xl flex items-center justify-center shadow-lg">
          👩‍💻
        </Avatar>
      </motion.div>

      {/* Orbit Icons */}

      {tech.map((t, i) => (
        <motion.div
          key={i}
          className={`absolute w-12 h-12 flex items-center justify-center rounded-full bg-white/5 backdrop-blur-md border border-white/10 shadow-lg text-xl ${t.color}`}
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "linear",
          }}
          style={{
            transform: `rotate(${i * 60}deg) translate(130px) rotate(-${i * 60}deg)`,
          }}
        >
          {t.icon}
        </motion.div>
      ))}
    </div>
  );
}

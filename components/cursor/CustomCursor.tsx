"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [enabled] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: coarse)").matches,
  );
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const move = (event: MouseEvent) => {
      setPos({ x: event.clientX, y: event.clientY });
    };

    const handleHoverStart = () => setHover(true);
    const handleHoverEnd = () => setHover(false);

    window.addEventListener("mousemove", move);

    const bindInteractiveElements = () => {
      const elements = document.querySelectorAll(
        "a, button, input, textarea, [role='button']",
      );

      elements.forEach((element) => {
        element.addEventListener("mouseenter", handleHoverStart);
        element.addEventListener("mouseleave", handleHoverEnd);
      });

      return elements;
    };

    const elements = bindInteractiveElements();

    return () => {
      window.removeEventListener("mousemove", move);
      elements.forEach((element) => {
        element.removeEventListener("mouseenter", handleHoverStart);
        element.removeEventListener("mouseleave", handleHoverEnd);
      });
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <>
      <motion.div
        animate={{
          x: pos.x,
          y: pos.y,
          scale: hover ? 1.8 : 1,
        }}
        transition={{ type: "spring", stiffness: 130, damping: 20 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[linear-gradient(135deg,rgba(var(--hero-from),0.7),rgba(var(--hero-via),0.7),rgba(var(--hero-to),0.7))] opacity-30 blur-md"
      />

      <motion.div
        animate={{
          x: pos.x,
          y: pos.y,
          scale: hover ? 0.75 : 1,
        }}
        transition={{ type: "spring", stiffness: 280, damping: 25 }}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
      />
    </>
  );
}

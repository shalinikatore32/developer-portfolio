"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, User, Zap, LayoutGrid, Clock, GraduationCap, Mail, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/components/theme/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home", icon: Home },
  { name: "About", href: "#about", icon: User },
  { name: "Skills", href: "#skills", icon: Zap },
  { name: "Projects", href: "#projects", icon: LayoutGrid },
  { name: "Experience", href: "#experience", icon: Clock },
  { name: "Education", href: "#education", icon: GraduationCap },
  { name: "Contact", href: "#contact", icon: Mail },
];

function DockIcon({ link, mouseX }: { link: any; mouseX: any }) {
  const ref = useRef<HTMLDivElement>(null);

  const distanceOrigin = useTransform(mouseX, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distanceOrigin, [-150, 0, 150], [48, 70, 48]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  const [hovered, setHovered] = useState(false);

  return (
    <Link href={link.href} passHref className="block">
      <motion.div
        ref={ref}
        style={{ width, height: width }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative flex items-center justify-center rounded-full bg-black/5 shadow-sm backdrop-blur-xl border border-white/20 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10 hover:bg-black/10 transition-colors cursor-pointer"
      >
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 2, x: "-50%" }}
              className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background font-medium shadow-xl"
            >
              {link.name}
            </motion.div>
          )}
        </AnimatePresence>
        <link.icon className="size-[40%] text-foreground" />
      </motion.div>
    </Link>
  );
}

export default function Navbar() {
  const mouseX = useMotionValue(Infinity);
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="fixed inset-x-0 top-4 z-50 pointer-events-none">
        <div className="section-shell pointer-events-auto">
          <div className="flex items-center justify-between gap-4 glass-panel rounded-full px-4 py-2 sm:px-6">
            <Link href="#home" className="flex items-center gap-3">
              <motion.div
                whileHover={{ rotate: 8, scale: 1.04 }}
                className="flex size-11 items-center justify-center rounded-full bg-foreground text-background text-sm font-bold shadow-lg"
              >
                SK
              </motion.div>
              <div className="hidden sm:block">

                <p className="text-sm font-semibold tracking-[0.18em] text-foreground uppercase leading-tight">
                  Shalini Katore
                </p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Button
                asChild
                className="h-11 rounded-full bg-[linear-gradient(135deg,rgba(var(--hero-from),0.95),rgba(var(--hero-via),0.92),rgba(var(--hero-to),0.92))] px-5 text-white shadow-lg shadow-sky-500/20 hover:scale-[1.02] border-none"
              >
                <Link href="#contact">Let&apos;s Talk</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Desktop Floating Dock */}
      <div className="fixed bottom-6 left-1/2 z-50 hidden -translate-x-1/2 lg:block">
        <motion.div
          className="flex h-16 items-end gap-3 rounded-full border border-white/20 bg-white/70 px-4 pb-2 shadow-[0_20px_80px_-30px_rgba(15,23,42,0.5)] backdrop-blur-2xl dark:border-white/10 dark:bg-black/50"
          onMouseMove={(e) => mouseX.set(e.pageX)}
          onMouseLeave={() => mouseX.set(Infinity)}
        >
          {navLinks.map((link) => (
            <DockIcon key={link.name} link={link} mouseX={mouseX} />
          ))}
        </motion.div>
      </div>

      {/* Mobile Menu & Floating Button */}
      <div className="fixed bottom-6 right-6 z-50 lg:hidden">
        <div className="relative">
          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="absolute bottom-16 right-0 mb-2 flex flex-col items-center gap-2 rounded-[28px] border border-white/20 bg-white/70 p-2 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-black/50"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 transition-colors hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10"
                  >
                    <link.icon className="size-4 text-foreground" />
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <Button
            type="button"
            variant="outline"
            size="icon"
            className="size-14 rounded-full border border-white/40 bg-white/80 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-white/10 text-foreground"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </Button>
        </div>
      </div>
    </>
  );
}

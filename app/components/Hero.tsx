"use client";

import { motion } from "framer-motion";
import RotatingText from "./RotateText";

const containerVariants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 1, y: 0 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center justify-center px-6 md:min-h-screen md:px-16 md:pt-20"
    >
      <motion.div
        variants={containerVariants}
        initial="visible"
        animate="visible"
        className="flex w-full max-w-4xl flex-col items-center text-center md:items-start md:text-left"
      >
        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl   font-bold tracking-tighter leading-[0.95] mb-8"
        >
          Hi, I'm <span className="text-primary">Mahi Teja</span> —
          <br />
          I build <RotatingText /> web systems.
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-12"
        >
          Focused on building high-performance backends and responsive frontends
          for real-time applications.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="mb-16 flex flex-col flex-wrap items-center justify-center gap-5 md:flex-row md:justify-start"
        >
          <a
            href="#projects"
            className="rounded-full bg-primary px-8 py-4 text-sm font-semibold text-background transition-all hover:opacity-90 active:scale-95"
          >
            View Work
          </a>

          <a
            href="#contact"
            className="rounded-full border border-black/10 px-8 py-4 text-sm font-semibold transition-all hover:bg-black/5 active:scale-95 dark:border-white/10 dark:hover:bg-white/5"
          >
            Let&apos;s Connect
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

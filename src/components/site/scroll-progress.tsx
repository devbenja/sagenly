"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Fixed top progress bar driven by whole-page scroll progress.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed left-0 top-0 z-[60] h-[3px] w-full origin-left bg-gradient-to-r from-navy via-blue to-sky shadow-[0_0_18px_rgba(55,138,221,0.5)]"
    />
  );
}

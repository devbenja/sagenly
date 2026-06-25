"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

/**
 * The signature background of the site.
 *
 * A fixed, full-viewport layered backdrop that sits behind all content (z-0).
 * Three giant colour "aurora" blobs (emerald → amber → magenta) cross-fade
 * and parallax as the user scrolls down — and reverse as they scroll back up —
 * so the background always "combines" with whichever section is on screen.
 *
 * Layers, from back to front:
 *  1. Base warm-charcoal wash
 *  2. Slow drifting grid (parallax y)
 *  3. Three radial aurora blobs, each with its own opacity/scale/translate
 *     driven by scroll progress
 *  4. Vignette + bottom fade for legibility
 */
export function ParallaxBackground() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Each blob has a different speed + opacity curve so they cross-fade through the scroll.
  const emeraldY = useTransform(scrollYProgress, [0, 1], ["0%", "46%"]);
  const emeraldOpacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.42, 1],
    [0.9, 0.5, 0.18, 0.12]
  );
  const emeraldScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  const amberY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);
  const amberOpacity = useTransform(
    scrollYProgress,
    [0, 0.32, 0.58, 0.8, 1],
    [0.12, 0.55, 0.85, 0.45, 0.2]
  );
  const amberScale = useTransform(scrollYProgress, [0, 1], [0.9, 1.2]);

  const magentaY = useTransform(scrollYProgress, [0, 1], ["0%", "26%"]);
  const magentaOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 0.74, 1],
    [0.1, 0.25, 0.7, 0.85]
  );
  const magentaScale = useTransform(scrollYProgress, [0, 1], [0.85, 1.15]);

  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const gridOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.5, 0.35, 0.55]
  );

  if (reduce) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
      >
        <div
          className="absolute -left-32 -top-32 h-[60vh] w-[60vh] rounded-full opacity-30 blur-[120px]"
          style={{ background: "oklch(0.82 0.19 145)" }}
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      {/* Base wash */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_-10%,oklch(0.2_0.02_120)_0%,oklch(0.135_0.006_75)_55%,oklch(0.11_0.005_75)_100%)]" />

      {/* Parallax grid */}
      <motion.div
        style={{ y: gridY, opacity: gridOpacity }}
        className="absolute inset-[-10%] bg-grid [background-size:64px_64px] [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]"
      />

      {/* Emerald aurora — dominant in hero */}
      <motion.div
        style={{ y: emeraldY, opacity: emeraldOpacity, scale: emeraldScale }}
        className="absolute -left-[12%] top-[-8%] h-[78vh] w-[78vh] rounded-full blur-[120px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,oklch(0.82_0.19_145/0.85),oklch(0.82_0.19_145/0.25)_45%,transparent_70%)]" />
      </motion.div>

      {/* Amber aurora — dominant mid-page */}
      <motion.div
        style={{ y: amberY, opacity: amberOpacity, scale: amberScale }}
        className="absolute right-[-10%] top-[18%] h-[70vh] w-[70vh] rounded-full blur-[130px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,oklch(0.8_0.16_70/0.8),oklch(0.8_0.16_70/0.2)_45%,transparent_72%)]" />
      </motion.div>

      {/* Magenta aurora — dominant in testimonials/contact */}
      <motion.div
        style={{ y: magentaY, opacity: magentaOpacity, scale: magentaScale }}
        className="absolute bottom-[-12%] left-[22%] h-[72vh] w-[72vh] rounded-full blur-[130px]"
      >
        <div className="h-full w-full rounded-full bg-[radial-gradient(circle_at_center,oklch(0.66_0.23_350/0.8),oklch(0.66_0.23_350/0.2)_45%,transparent_72%)]" />
      </motion.div>

      {/* Vignette for legibility */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_50%,transparent_55%,oklch(0.1_0.005_75/0.65)_100%)]" />
      {/* Bottom fade into background */}
      <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

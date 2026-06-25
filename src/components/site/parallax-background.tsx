"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Sagenly signature background — crisp, NOT blurred.
 *
 * A fixed, full-viewport layered backdrop (z-0) that sits behind all content.
 * Sharp geometric elements (grid, outlined shapes, accent bands) parallax at
 * different speeds and cross-fade as the user scrolls down — and reverse as
 * they scroll back up — so the background always "combines" with whichever
 * section is on screen.
 *
 * Layers, back to front:
 *  1. Ice -> white vertical wash
 *  2. Crisp navy grid (parallax y, masked)
 *  3. Three outlined geometric shapes (navy / sky / emerald) that drift +
 *     cross-fade through the scroll
 *  4. A few solid accent bands (sky / emerald / navy) whose opacity tracks
 *     scroll progress so the page hue shifts section by section
 *  5. Soft top fade so the navbar stays legible
 */
export function ParallaxBackground() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Grid drifts slowly.
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const gridOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.55, 0.4, 0.6]
  );

  // Outlined navy ring — dominant in hero, drifts down + fades.
  const navyY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const navyOpacity = useTransform(
    scrollYProgress,
    [0, 0.28, 0.5, 1],
    [0.5, 0.32, 0.18, 0.1]
  );
  const navyRotate = useTransform(scrollYProgress, [0, 1], [0, 40]);

  // Sky diagonal band — dominant mid-page.
  const skyY = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);
  const skyOpacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.6, 0.85, 1],
    [0.1, 0.4, 0.6, 0.35, 0.12]
  );

  // Emerald outlined square — dominant late page.
  const emeraldY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const emeraldOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 0.78, 1],
    [0.08, 0.2, 0.55, 0.7]
  );
  const emeraldRotate = useTransform(scrollYProgress, [0, 1], [0, -30]);

  // Dotted field for texture.
  const dotsY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);

  if (reduce) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
      >
        <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(80%_70%_at_50%_30%,black,transparent)]" />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      {/* Base wash: ice at top -> white -> ice at bottom */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#e6f1fb_0%,#ffffff_45%,#eef5fc_100%)]" />

      {/* Crisp navy grid */}
      <motion.div
        style={{ y: gridY, opacity: gridOpacity }}
        className="absolute inset-[-8%] bg-grid [background-size:64px_64px] [mask-image:radial-gradient(82%_70%_at_50%_30%,black,transparent)]"
      />

      {/* Dotted texture field */}
      <motion.div
        style={{ y: dotsY }}
        className="absolute inset-[-8%] bg-dots opacity-50 [mask-image:radial-gradient(70%_60%_at_80%_20%,black,transparent)]"
      />

      {/* Outlined navy ring (top-left) */}
      <motion.div
        style={{ y: navyY, opacity: navyOpacity, rotate: navyRotate }}
        className="absolute -left-[10%] top-[-6%] h-[70vmin] w-[70vmin] rounded-full border-[1.5px] border-navy/25"
      >
        <div className="absolute inset-[14%] rounded-full border border-navy/15" />
        <div className="absolute inset-[30%] rounded-full border border-navy/10" />
      </motion.div>

      {/* Sky diagonal band (right) — crisp solid, slight transparency */}
      <motion.div
        style={{ y: skyY, opacity: skyOpacity }}
        className="absolute right-[-12%] top-[22%] h-[60vmin] w-[60vmin] rotate-[18deg] rounded-[2rem] bg-sky/12 border border-sky/25"
      >
        <div className="absolute inset-[18%] rounded-[1.5rem] border border-sky/20" />
      </motion.div>

      {/* Emerald outlined square (bottom-left) */}
      <motion.div
        style={{ y: emeraldY, opacity: emeraldOpacity, rotate: emeraldRotate }}
        className="absolute bottom-[-8%] left-[14%] h-[55vmin] w-[55vmin] rounded-[2.5rem] border-[1.5px] border-emerald/35"
      >
        <div className="absolute inset-[20%] rounded-[2rem] border border-emerald/20" />
        <div className="absolute inset-[40%] rounded-[1.5rem] bg-emerald/10" />
      </motion.div>

      {/* Thin accent line top — sky */}
      <motion.div
        style={{ opacity: skyOpacity }}
        className="absolute left-0 top-[14%] h-px w-full bg-gradient-to-r from-transparent via-sky/40 to-transparent"
      />
      {/* Thin accent line bottom — emerald */}
      <motion.div
        style={{ opacity: emeraldOpacity }}
        className="absolute left-0 bottom-[18%] h-px w-full bg-gradient-to-r from-transparent via-emerald/40 to-transparent"
      />

      {/* Top fade for navbar legibility */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-white/80 to-transparent" />
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}

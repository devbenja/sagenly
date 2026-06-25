"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, Sparkles, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollTitle } from "./scroll-title";

const FLOAT_CHIPS = [
  { label: "Next.js", x: "-32%", y: "-18%", delay: 0 },
  { label: "TypeScript", x: "30%", y: "-22%", delay: 0.4 },
  { label: "Prisma", x: "38%", y: "12%", delay: 0.8 },
  { label: "AI / LLM", x: "-36%", y: "16%", delay: 1.2 },
  { label: "Edge", x: "8%", y: "-30%", delay: 1.6 },
  { label: "Design Sys.", x: "-10%", y: "30%", delay: 2.0 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Hero-scoped parallax — content drifts + fades as you leave the hero.
  const yContent = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const yOrbit = useTransform(scrollYProgress, [0, 1], ["0%", "-26%"]);
  const rotateOrbit = useTransform(scrollYProgress, [0, 1], [0, 60]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-28 pb-24 sm:px-6"
    >
      {/* Orbiting visual behind headline */}
      <motion.div
        aria-hidden
        style={{ y: reduce ? 0 : yOrbit, rotate: reduce ? 0 : rotateOrbit }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[120vmin] w-[120vmin] -translate-x-1/2 -translate-y-1/2"
      >
        <div className="absolute inset-0 rounded-full border border-navy/10" />
        <div className="absolute inset-[12%] rounded-full border border-blue/10" />
        <div className="absolute inset-[26%] rounded-full border border-sky/10" />
        <div className="absolute inset-[40%] rounded-full border border-emerald/15" />
        {/* Orbiting nodes */}
        <div className="absolute inset-0 animate-spin-slow">
          <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-blue shadow-[0_0_18px_rgba(24,95,165,0.8)]" />
        </div>
        <div className="absolute inset-[12%] animate-spin-slow [animation-direction:reverse] [animation-duration:34s]">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-sky shadow-[0_0_16px_rgba(55,138,221,0.8)]" />
        </div>
        <div className="absolute inset-[26%] animate-spin-slow [animation-duration:42s]">
          <span className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-emerald shadow-[0_0_14px_rgba(29,158,117,0.8)]" />
        </div>
      </motion.div>

      {/* Floating tech chips */}
      {!reduce &&
        FLOAT_CHIPS.map((c) => (
          <motion.div
            key={c.label}
            aria-hidden
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + c.delay * 0.15, duration: 0.6 }}
            style={{ left: c.x, top: c.y }}
            className="pointer-events-none absolute z-10"
          >
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 5 + c.delay,
                repeat: Infinity,
                ease: "easeInOut",
                delay: c.delay,
              }}
              className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-navy/80 shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-blue" />
              {c.label}
            </motion.span>
          </motion.div>
        ))}

      {/* Main content */}
      <motion.div
        style={{ y: reduce ? 0 : yContent, opacity: reduce ? 1 : opacity, scale: reduce ? 1 : scale }}
        className="relative z-20 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="glass mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-navy/80 shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5 text-blue" />
          Software studio · est. 2017
          <span className="mx-1 h-3 w-px bg-navy/15" />
          <span className="inline-flex items-center gap-1 text-emerald">
            <Star className="h-3 w-3 fill-emerald" /> 4.9 / 5
          </span>
        </motion.div>

        <ScrollTitle
          as="h1"
          distance={120}
          className="font-display text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-6xl md:text-7xl"
        >
          <Word text="We" delay={0.05} />{" "}
          <Word text="build" delay={0.12} />{" "}
          <span className="gradient-text">
            <Word text="software" delay={0.2} />
          </span>
          <br className="hidden sm:block" />{" "}
          <Word text="ambitious" delay={0.3} />{" "}
          <Word text="teams" delay={0.38} />{" "}
          <Word text="bet" delay={0.46} />{" "}
          <Word text="on." delay={0.54} />
        </ScrollTitle>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="mt-6 max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg"
        >
          Sagenly is a senior software studio. We design, ship, and scale web
          platforms, AI products, and design systems — from first commit to
          global launch. No agencies-in-between, no junior hand-offs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
          className="mt-9 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button
            asChild
            size="lg"
            className="group h-12 rounded-full bg-blue px-7 text-white hover:bg-navy hover:shadow-[0_0_30px_rgba(24,95,165,0.35)]"
          >
            <Link href="#contact">
              Start a project
              <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-12 rounded-full border-navy/15 bg-white/60 px-7 text-navy backdrop-blur hover:bg-white"
          >
            <Link href="#work">See selected work</Link>
          </Button>
        </motion.div>

        {/* Mini stat row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.7 }}
          className="mt-14 grid w-full max-w-xl grid-cols-3 gap-4 border-t border-navy/10 pt-6"
        >
          {[
            { v: "180+", l: "Products shipped" },
            { v: "7 yrs", l: "Avg. seniority" },
            { v: "$420M", l: "Funded by clients" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                {s.v}
              </div>
              <div className="mt-1 text-[11px] uppercase tracking-wider text-muted-foreground sm:text-xs">
                {s.l}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 text-muted-foreground"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function Word({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
    >
      {text}
    </motion.span>
  );
}

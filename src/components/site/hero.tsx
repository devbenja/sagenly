"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollTitle } from "./scroll-title";
import { cn } from "@/lib/utils";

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

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-28 pb-24 sm:px-6"
    >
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
          Software studio
        </motion.div>

        <ScrollTitle
          as="h1"
          className="font-display text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-navy sm:text-6xl md:text-7xl"
        >
          <Word text="We" delay={0.05} />{" "}
          <Word text="build" delay={0.12} />{" "}
          <Word text="software" delay={0.2} className="gradient-text" />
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

function Word({
  text,
  delay,
  className,
}: {
  text: string;
  delay: number;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn("inline-block", className)}
    >
      {text}
    </motion.span>
  );
}

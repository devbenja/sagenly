"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { SectionHeading } from "./section-heading";

type Stat = {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  decimals?: number;
};

const STATS: Stat[] = [
  { value: 180, suffix: "+", label: "Products shipped" },
  { value: 420, prefix: "$", suffix: "M", label: "Funded by our clients" },
  { value: 7, suffix: " yrs", label: "Avg. engineer seniority" },
  { value: 98, suffix: "%", label: "Client retention" },
  { value: 40, suffix: "+", label: "Senior engineers & designers" },
  { value: 12, suffix: "", label: "Countries we've shipped from" },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };
  const item: Variants = {
    hidden: { opacity: 0, y: 20, filter: "blur(8px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="By the numbers"
          title={
            <>
              Outcomes, <span className="gradient-text">not vanity metrics.</span>
            </>
          }
          description="The work compounds. Here's what seven years of senior, full-stack delivery looks like in aggregate."
          align="center"
          className="mx-auto items-center"
        />

        <motion.div
          ref={ref}
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          animate={inView ? "visible" : "hidden"}
          className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-navy/10 bg-navy/5 shadow-sm sm:grid-cols-3"
        >
          {STATS.map((s) => (
            <motion.div
              key={s.label}
              variants={reduce ? undefined : item}
              className="relative bg-white/80 p-6 backdrop-blur-sm sm:p-8"
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-ice/50 to-transparent" />
              <div className="relative">
                <div className="font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl md:text-5xl">
                  <Counter
                    value={s.value}
                    prefix={s.prefix}
                    suffix={s.suffix}
                    decimals={s.decimals}
                    active={inView}
                  />
                </div>
                <div className="mt-2 text-xs uppercase tracking-wider text-muted-foreground sm:text-sm">
                  {s.label}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Counter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  active,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  active: boolean;
}) {
  const reduce = useReducedMotion();

  // When inactive or reduced-motion, render a static value directly — no
  // state, no effect, no animation. The animated variant only mounts while
  // the stat is on screen and motion is allowed.
  if (!active || reduce) {
    const v = active ? value : 0;
    return (
      <span>
        {prefix}
        {v.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        })}
        {suffix}
      </span>
    );
  }

  return (
    <AnimatedValue
      value={value}
      prefix={prefix}
      suffix={suffix}
      decimals={decimals}
    />
  );
}

function AnimatedValue({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const duration = 1400;
    const start = performance.now();
    // All setState calls happen inside the rAF callback (an external async
    // callback), never synchronously in the effect body.
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // easeOutExpo
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
      setDisplay(value * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span>
      {prefix}
      {display.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      })}
      {suffix}
    </span>
  );
}

"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { Search, PenTool, Hammer, Rocket, TrendingUp } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type Phase = {
  no: string;
  icon: React.ElementType;
  title: string;
  duration: string;
  summary: string;
  deliverables: string[];
};

const PHASES: Phase[] = [
  {
    no: "01",
    icon: Search,
    title: "Discover",
    duration: "1–2 weeks",
    summary:
      "We embed with your team, map the problem space, and pressure-test assumptions before a line of code. Output: a shared blueprint everyone signs off on.",
    deliverables: ["Discovery workshop", "Technical spec", "Risk register"],
  },
  {
    no: "02",
    icon: PenTool,
    title: "Design",
    duration: "2–3 weeks",
    summary:
      "Information architecture, flows, and a clickable prototype in your brand. We design the system, not just the screens — tokens, components, and motion.",
    deliverables: ["Prototype", "Design tokens", "Component sketches"],
  },
  {
    no: "03",
    icon: Hammer,
    title: "Build",
    duration: "6–12 weeks",
    summary:
      "Senior engineers ship in two-week increments against the plan. You get a working build every Friday, with demos and a live status board.",
    deliverables: ["Weekly releases", "CI/CD pipeline", "Live status board"],
  },
  {
    no: "04",
    icon: Rocket,
    title: "Ship",
    duration: "1–2 weeks",
    summary:
      "Hardening, load testing, observability, and a staged rollout. We don't call it done until it's in your users' hands and the dashboards are green.",
    deliverables: ["Load tests", "Observability", "Launch runbook"],
  },
  {
    no: "05",
    icon: TrendingUp,
    title: "Scale",
    duration: "Ongoing",
    summary:
      "We stay on as a fractional engineering team — performance work, new features, and on-call support so you can keep momentum after launch.",
    deliverables: ["Retainer", "On-call", "Roadmap reviews"],
  },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end end"],
  });

  // The gradient line fills as the user scrolls through the timeline.
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const lineGlow = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 0.7, 1]);

  return (
    <section
      id="process"
      className="relative z-10 overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="How we work"
          title={
            <>
              A process that{" "}
              <span className="gradient-text">shows its work.</span>
            </>
          }
          description="No black boxes. You see progress every week, with senior people on the build from day one to launch — and beyond."
          align="center"
          className="mx-auto items-center"
        />

        <div ref={ref} className="relative mt-16 sm:mt-20">
          {/* Vertical track */}
          <div
            aria-hidden
            className="absolute left-[27px] top-2 bottom-2 w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2"
          />
          {/* Animated gradient fill */}
          <motion.div
            aria-hidden
            style={
              reduce
                ? undefined
                : { scaleY: lineScale, opacity: lineGlow }
            }
            className="absolute left-[27px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-brand via-amber to-magenta sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="flex flex-col gap-10 sm:gap-16">
            {PHASES.map((p, i) => (
              <PhaseRow key={p.no} phase={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PhaseRow({ phase, index }: { phase: Phase; index: number }) {
  const reduce = useReducedMotion();
  const Icon = phase.icon;
  const isLeft = index % 2 === 0;

  return (
    <div
      className={cn(
        "relative grid grid-cols-[44px_1fr] gap-4 sm:grid-cols-2 sm:gap-12",
        isLeft ? "sm:[&>div:nth-child(2)]:order-1" : ""
      )}
    >
      {/* Node */}
      <div className="absolute left-0 top-0 z-10 sm:left-1/2 sm:-translate-x-1/2">
        <Reveal from="none" amount={0.6}>
          <div className="relative flex h-[56px] w-[56px] items-center justify-center rounded-full border border-white/15 bg-background">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-brand/20 to-transparent" />
            <Icon className="relative h-5 w-5 text-brand" />
            {/* pulse */}
            <span className="absolute inset-0 rounded-full border border-brand/30 animate-pulse-ring" />
          </div>
        </Reveal>
      </div>

      {/* Spacer for the node column on mobile is handled by grid; on desktop we place content on one side */}
      <div className="hidden sm:block" />

      {/* Content card */}
      <div
        className={cn(
          "col-start-2 sm:col-start-auto",
          isLeft ? "sm:pr-4 sm:text-right" : "sm:col-start-2 sm:pl-4"
        )}
      >
        <Reveal
          from={isLeft ? "left" : "right"}
          amount={0.4}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-white/20 sm:p-6"
        >
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
          <div className="relative">
            <div
              className={cn(
                "flex items-center gap-3",
                isLeft && "sm:flex-row-reverse"
              )}
            >
              <span className="font-mono text-xs text-brand">{phase.no}</span>
              <span className="h-px w-6 bg-gradient-to-r from-brand to-transparent" />
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {phase.duration}
              </span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              {phase.title}
            </h3>
            <p className="mt-2 text-pretty text-sm text-muted-foreground sm:text-base">
              {phase.summary}
            </p>
            <ul
              className={cn(
                "mt-4 flex flex-wrap gap-2",
                isLeft && "sm:justify-end"
              )}
            >
              {phase.deliverables.map((d) => (
                <li
                  key={d}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/70"
                >
                  {d}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

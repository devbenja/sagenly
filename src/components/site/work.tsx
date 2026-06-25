"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type CaseStudy = {
  slug: string;
  client: string;
  title: string;
  category: string;
  blurb: string;
  image: string;
  metric: { value: string; label: string };
  stack: string[];
  accent: "brand" | "amber" | "magenta";
};

const CASES: CaseStudy[] = [
  {
    slug: "northwind",
    client: "Northwind Capital",
    title: "A real-time trading desk, rebuilt for the cloud",
    category: "Web Platform",
    blurb:
      "We replaced a legacy terminal stack with an edge-rendered Next.js platform handling 12k concurrent sessions with sub-100ms updates.",
    image: "/work/work-1.jpg",
    metric: { value: "−68%", label: "load time" },
    stack: ["Next.js", "WebSockets", "Postgres", "AWS"],
    accent: "brand",
  },
  {
    slug: "mosaic",
    client: "Mosaic AI",
    title: "From docs to answers: a retrieval copilot",
    category: "AI Product",
    blurb:
      "A grounded LLM assistant over 4M internal documents — with evals, guardrails, and a feedback loop that compounds accuracy every week.",
    image: "/work/work-2.jpg",
    metric: { value: "4M+", label: "docs indexed" },
    stack: ["LLM", "RAG", "pgvector", "Evals"],
    accent: "amber",
  },
  {
    slug: "lumen",
    client: "Lumen Health",
    title: "A patient companion app that feels human",
    category: "Mobile + AI",
    blurb:
      "An offline-first React Native app with a triage copilot, shipped to 200k patients across iOS and Android in one codebase.",
    image: "/work/work-3.jpg",
    metric: { value: "200k", label: "patients" },
    stack: ["React Native", "Expo", "LLM", "HIPAA"],
    accent: "magenta",
  },
  {
    slug: "vertex",
    client: "Vertex Robotics",
    title: "A control plane for a fleet of autonomous units",
    category: "IoT + Platform",
    blurb:
      "Real-time telemetry, mission planning, and a multi-tenant control plane — all observable, all tested, all shipped in 11 weeks.",
    image: "/work/work-4.jpg",
    metric: { value: "11 wks", label: "to launch" },
    stack: ["Edge", "WebRTC", "K8s", "Grafana"],
    accent: "amber",
  },
];

const ACCENT_TEXT = {
  brand: "text-brand",
  amber: "text-amber",
  magenta: "text-magenta",
} as const;

export function Work() {
  return (
    <section
      id="work"
      className="relative z-10 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="03"
            eyebrow="Selected work"
            title={
              <>
                Products that{" "}
                <span className="gradient-text">earn their keep.</span>
              </>
            }
            description="A few of the platforms, copilots, and systems we've shipped. Names are changed where required — the outcomes are real."
          />
          <Reveal from="right" delay={0.1}>
            <a
              href="#contact"
              className="hidden whitespace-nowrap rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur transition-colors hover:bg-white/10 sm:inline-flex"
            >
              Start your case study
            </a>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-10 sm:gap-16">
          {CASES.map((c, i) => (
            <CaseRow key={c.slug} study={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CaseRow({ study, index }: { study: CaseStudy; index: number }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Image moves slower than scroll = parallax depth.
  const yImg = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12]);
  const isLeft = index % 2 === 0;

  return (
    <article
      ref={ref}
      className="group grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-2"
    >
      {/* Image */}
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-white/10",
          !isLeft && "lg:order-2"
        )}
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-card">
          <motion.img
            src={study.image}
            alt={`${study.client} — ${study.title}`}
            loading="lazy"
            style={reduce ? undefined : { y: yImg, scale: scaleImg }}
            className="h-[115%] w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>
        {/* gradient veil */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent" />
        {/* metric chip */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl border border-white/15 bg-background/70 px-3 py-2 backdrop-blur-md">
          <TrendingUp className={cn("h-4 w-4", ACCENT_TEXT[study.accent])} />
          <div className="leading-none">
            <div className="font-display text-lg font-semibold">
              {study.metric.value}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
              {study.metric.label}
            </div>
          </div>
        </div>
        {/* category chip */}
        <div className="absolute right-4 top-4 rounded-full border border-white/15 bg-background/70 px-3 py-1 text-[11px] font-medium text-foreground/80 backdrop-blur-md">
          {study.category}
        </div>
      </div>

      {/* Content */}
      <div className={cn(!isLeft && "lg:order-1")}>
        <Reveal from={isLeft ? "right" : "left"} amount={0.4}>
          <div className="flex items-center gap-3">
            <span className={cn("font-mono text-xs", ACCENT_TEXT[study.accent])}>
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="h-px w-8 bg-gradient-to-r from-white/30 to-transparent" />
            <span className="text-sm font-medium text-foreground/80">
              {study.client}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-balance sm:text-3xl">
            {study.title}
          </h3>
          <p className="mt-3 max-w-xl text-pretty text-muted-foreground">
            {study.blurb}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {study.stack.map((s) => (
              <li
                key={s}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/70"
              >
                {s}
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline-offset-4 transition-colors hover:text-brand hover:underline"
          >
            Read the case study
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </article>
  );
}

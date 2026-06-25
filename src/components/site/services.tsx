"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Palette,
  Cloud,
  Smartphone,
  Database,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type Service = {
  icon: React.ElementType;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  accent: "brand" | "amber" | "magenta";
  span: string;
};

const SERVICES: Service[] = [
  {
    icon: Code2,
    title: "Web Platforms",
    tagline: "Production-grade apps",
    description:
      "High-performance Next.js platforms, dashboards, and marketplaces engineered for scale — sub-second loads, edge-rendered, fully typed.",
    bullets: ["Next.js + React", "Edge / Serverless", "Design systems"],
    accent: "brand",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    icon: BrainCircuit,
    title: "AI Products",
    tagline: "LLM & RAG systems",
    description:
      "Custom copilots, retrieval pipelines, and agents wired into your data — shipped responsibly with evals and guardrails.",
    bullets: ["LLM apps", "RAG pipelines", "Evals & guardrails"],
    accent: "amber",
    span: "lg:col-span-2",
  },
  {
    icon: Palette,
    title: "Design Systems",
    tagline: "Reusable at scale",
    description:
      "Token-driven component libraries your whole org can build with.",
    bullets: ["Tokens", "Component libs", "Docs"],
    accent: "magenta",
    span: "",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    tagline: "Ship daily, safely",
    description:
      "CI/CD, IaC, observability, and zero-downtime deploys on AWS, GCP, or Vercel.",
    bullets: ["CI/CD", "IaC", "Observability"],
    accent: "brand",
    span: "",
  },
  {
    icon: Smartphone,
    title: "Mobile & Cross-platform",
    tagline: "One codebase, every device",
    description:
      "React Native and Expo apps that feel native, shipped to iOS and Android from a shared core.",
    bullets: ["React Native", "Expo", "Offline-first"],
    accent: "amber",
    span: "lg:col-span-2",
  },
  {
    icon: Database,
    title: "Data Engineering",
    tagline: "Pipelines & warehouses",
    description:
      "Streaming pipelines, warehouses, and analytics layers that turn raw events into decisions.",
    bullets: ["ETL/ELT", "Warehouses", "Realtime"],
    accent: "magenta",
    span: "",
  },
];

const ACCENT_MAP = {
  brand: {
    text: "text-brand",
    bg: "bg-brand/10",
    ring: "group-hover:border-brand/50",
    glow: "group-hover:shadow-[0_24px_80px_-24px_oklch(0.82_0.19_145/0.5)]",
    dot: "bg-brand",
    grad: "from-brand/20 to-transparent",
  },
  amber: {
    text: "text-amber",
    bg: "bg-amber/10",
    ring: "group-hover:border-amber/50",
    glow: "group-hover:shadow-[0_24px_80px_-24px_oklch(0.8_0.16_70/0.5)]",
    dot: "bg-amber",
    grad: "from-amber/20 to-transparent",
  },
  magenta: {
    text: "text-magenta",
    bg: "bg-magenta/10",
    ring: "group-hover:border-magenta/50",
    glow: "group-hover:shadow-[0_24px_80px_-24px_oklch(0.66_0.23_350/0.5)]",
    dot: "bg-magenta",
    grad: "from-magenta/20 to-transparent",
  },
} as const;

export function Services() {
  const reduce = useReducedMotion();
  return (
    <section id="services" className="relative z-10 px-4 py-24 sm:px-6 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="01"
          eyebrow="What we do"
          title={
            <>
              Six disciplines.{" "}
              <span className="gradient-text">One shipping team.</span>
            </>
          }
          description="We cover the full product lifecycle — strategy, design, engineering, and operations — so you never stitch vendors together. Senior people, end to end."
        />

        <Stagger className="mt-14 grid auto-rows-[minmax(0,1fr)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s) => {
            const a = ACCENT_MAP[s.accent];
            const Icon = s.icon;
            const isFeature = s.span.includes("row-span-2");
            return (
              <StaggerItem
                key={s.title}
                className={cn("group relative", s.span)}
              >
                <div
                  className={cn(
                    "card-hover relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-sm sm:p-6",
                    a.glow,
                    a.ring
                  )}
                >
                  {/* hover wash */}
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                      a.grad
                    )}
                  />
                  {/* corner accent */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      background:
                        s.accent === "brand"
                          ? "oklch(0.82 0.19 145 / 0.25)"
                          : s.accent === "amber"
                          ? "oklch(0.8 0.16 70 / 0.25)"
                          : "oklch(0.66 0.23 350 / 0.25)",
                    }}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl border border-white/10",
                        a.bg
                      )}
                    >
                      <Icon className={cn("h-5 w-5", a.text)} />
                    </div>
                    <ArrowUpRight
                      className={cn(
                        "h-4 w-4 -translate-y-1 translate-x-1 text-muted-foreground opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100",
                        a.text
                      )}
                    />
                  </div>

                  <div className="relative z-10 mt-5">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-1.5 w-1.5 rounded-full", a.dot)} />
                      <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                        {s.tagline}
                      </span>
                    </div>
                    <h3
                      className={cn(
                        "mt-2 font-display font-semibold tracking-tight",
                        isFeature ? "text-2xl sm:text-3xl" : "text-xl"
                      )}
                    >
                      {s.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-pretty text-muted-foreground",
                        isFeature ? "text-base sm:text-lg" : "text-sm"
                      )}
                    >
                      {s.description}
                    </p>
                  </div>

                  <ul className="relative z-10 mt-auto flex flex-wrap gap-2 pt-6">
                    {s.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-foreground/70"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>

        {/* footnote */}
        <Reveal from="up" delay={0.1} className="mt-10">
          <p className="text-center text-sm text-muted-foreground">
            Not sure which fits?{" "}
            <a
              href="#contact"
              className="font-medium text-brand underline-offset-4 hover:underline"
            >
              Tell us what you&rsquo;re building
            </a>{" "}
            and we&rsquo;ll map it back.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

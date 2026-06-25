"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Github, Linkedin, Twitter, ArrowUpRight } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "./reveal";
import { SectionHeading } from "./section-heading";
import { cn } from "@/lib/utils";

type Member = {
  name: string;
  role: string;
  initials: string;
  focus: string;
  accent: "brand" | "amber" | "magenta";
  bio: string;
};

const TEAM: Member[] = [
  {
    name: "Mara Velez",
    role: "Founding Partner · Engineering",
    initials: "MV",
    focus: "Distributed systems",
    accent: "brand",
    bio: "Ex-staff engineer. Led platform rebuilds at two unicorns before AXIOM.",
  },
  {
    name: "Idris Bello",
    role: "Partner · Design",
    initials: "IB",
    focus: "Design systems",
    accent: "amber",
    bio: "Built design systems used by 400+ product teams. Previously at a top-5 agency.",
  },
  {
    name: "Sana Okafor",
    role: "Head of AI",
    initials: "SO",
    focus: "LLM + RAG",
    accent: "magenta",
    bio: "Ships grounded copilots with evals. Published in NeurIPS workshops.",
  },
  {
    name: "Tomás Reinhardt",
    role: "Principal Engineer",
    initials: "TR",
    focus: "Edge & realtime",
    accent: "brand",
    bio: "Lives at the edge. Keeps p99 under 100ms no matter the traffic.",
  },
  {
    name: "Priya Nair",
    role: "Design Director",
    initials: "PN",
    focus: "Product & motion",
    accent: "amber",
    bio: "Turns ambiguous briefs into shipping prototypes in days, not months.",
  },
  {
    name: "Kenji Watanabe",
    role: "Staff Engineer",
    initials: "KW",
    focus: "Data & infra",
    accent: "magenta",
    bio: "Pipelines that don't break at 3am. Obsessed with observability.",
  },
];

const ACCENT = {
  brand: {
    ring: "group-hover:border-brand/50",
    glow: "from-brand/25 to-transparent",
    text: "text-brand",
    chip: "bg-brand/10 text-brand",
  },
  amber: {
    ring: "group-hover:border-amber/50",
    glow: "from-amber/25 to-transparent",
    text: "text-amber",
    chip: "bg-amber/10 text-amber",
  },
  magenta: {
    ring: "group-hover:border-magenta/50",
    glow: "from-magenta/25 to-transparent",
    text: "text-magenta",
    chip: "bg-magenta/10 text-magenta",
  },
} as const;

export function Studio() {
  const reduce = useReducedMotion();
  return (
    <section
      id="team"
      className="relative z-10 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          {/* Left: heading + narrative */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="05"
              eyebrow="The studio"
              title={
                <>
                  Senior people,{" "}
                  <span className="gradient-text">no hand-offs.</span>
                </>
              }
              description="AXIOM is a deliberately small studio of senior engineers and designers. The person who scopes your project is the person who writes the code. No layers, no juniors learning on your dime."
            />
            <Reveal from="up" delay={0.15}>
              <div className="mt-8 grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-white/10 bg-card/40 p-4">
                  <div className="font-display text-2xl font-semibold text-brand">
                    100%
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    Senior ownership of every ticket
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-card/40 p-4">
                  <div className="font-display text-2xl font-semibold text-amber">
                    &lt; 2 wks
                  </div>
                  <div className="mt-1 text-xs text-muted-foreground">
                    From intro call to kick-off
                  </div>
                </div>
              </div>
            </Reveal>
            <Reveal from="up" delay={0.2}>
              <a
                href="#contact"
                className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
              >
                Meet the team on a call
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </Reveal>
          </div>

          {/* Right: team grid */}
          <Stagger className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TEAM.map((m) => {
              const a = ACCENT[m.accent];
              return (
                <StaggerItem
                  key={m.name}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-sm transition-colors duration-500 sm:p-6"
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                      a.glow
                    )}
                  />
                  <div className="relative flex items-start gap-4">
                    {/* Avatar */}
                    <div className="relative shrink-0">
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-white/15 bg-background font-display text-lg font-semibold">
                        <span className={a.text}>{m.initials}</span>
                      </div>
                      <span
                        className={cn(
                          "absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-background",
                          m.accent === "brand"
                            ? "bg-brand"
                            : m.accent === "amber"
                            ? "bg-amber"
                            : "bg-magenta"
                        )}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-base font-semibold tracking-tight">
                          {m.name}
                        </h3>
                        <div className="flex gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                          {[Twitter, Linkedin, Github].map((Icon, i) => (
                            <span
                              key={i}
                              className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                            >
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {m.role}
                      </p>
                      <span
                        className={cn(
                          "mt-3 inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider",
                          a.chip
                        )}
                      >
                        {m.focus}
                      </span>
                      <p className="mt-3 text-pretty text-xs text-muted-foreground">
                        {m.bio}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

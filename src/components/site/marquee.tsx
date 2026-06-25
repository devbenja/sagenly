"use client";

import { Reveal } from "./reveal";

const ITEMS = [
  "Northwind Capital",
  "Lumen Health",
  "Vertex Robotics",
  "Cobalt",
  "Helio Labs",
  "Brightfold",
  "Quantum Pay",
  "Mosaic AI",
  "Pinecrest",
  "Atlas Mobility",
];

export function Marquee() {
  return (
    <section className="relative z-10 border-y border-white/5 bg-white/[0.02] py-10">
      <Reveal from="up" amount={0.4}>
        <p className="mb-6 text-center text-xs uppercase tracking-[0.25em] text-muted-foreground">
          Trusted by teams shipping at scale
        </p>
      </Reveal>
      <div className="mask-fade-x relative flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center gap-12 pr-12">
          {ITEMS.concat(ITEMS).map((name, i) => (
            <span
              key={`${name}-${i}`}
              className="whitespace-nowrap font-display text-xl font-medium text-foreground/40 transition-colors hover:text-foreground/80"
            >
              {name}
            </span>
          ))}
        </div>
        <div
          aria-hidden
          className="flex shrink-0 animate-marquee items-center gap-12 pr-12"
        >
          {ITEMS.concat(ITEMS).map((name, i) => (
            <span
              key={`${name}-dup-${i}`}
              className="whitespace-nowrap font-display text-xl font-medium text-foreground/40"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  accent: "blue" | "sky" | "emerald";
  metric: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Sagenly replaced a 12-person agency and shipped faster. They wrote the spec, the design system, and the platform — and they were the ones on the call every Friday. It's the most senior team I've worked with.",
    name: "Elena Park",
    role: "VP Engineering",
    company: "Northwind Capital",
    initials: "EP",
    accent: "blue",
    metric: "Shipped in 9 weeks",
  },
  {
    quote:
      "We'd been burned by AI prototypes that hallucinated in production. Sagenly built the eval harness first, then the product. Accuracy went from 61% to 94% in a quarter. They think like scientists.",
    name: "Marcus Hsu",
    role: "CTO",
    company: "Mosaic AI",
    initials: "MH",
    accent: "sky",
    metric: "94% grounded accuracy",
  },
  {
    quote:
      "Our patients can't tell the app was built by a small team, and that's the point. Offline-first, accessible, and on-brand. Lumen launched on time and we haven't had a P1 in eight months.",
    name: "Dr. Aisha Rahman",
    role: "Chief Product Officer",
    company: "Lumen Health",
    initials: "AR",
    accent: "emerald",
    metric: "0 P1s in 8 months",
  },
  {
    quote:
      "They treated our robotics fleet like a product, not a contract. The control plane is observable, tested, and documented well enough that our in-house team picked it up without a hitch.",
    name: "Felix Brandt",
    role: "Head of Software",
    company: "Vertex Robotics",
    initials: "FB",
    accent: "sky",
    metric: "11 weeks to launch",
  },
];

const ACCENT_TEXT = {
  blue: "text-blue",
  sky: "text-sky",
  emerald: "text-emerald",
} as const;

const ACCENT_BG = {
  blue: "from-blue/12",
  sky: "from-sky/12",
  emerald: "from-emerald/12",
} as const;

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  // Cards drift horizontally as you scroll — a subtle cinematic parallax.
  const x = useTransform(scrollYProgress, [0, 1], ["3%", "-12%"]);

  return (
    <section
      id="testimonials"
      className="relative z-10 overflow-hidden px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Voices"
          title={
            <>
              The people who{" "}
              <span className="gradient-text">bet on us.</span>
            </>
          }
          description="Founders and engineering leaders who put their roadmap in our hands — and came back for the next one."
          align="center"
          className="mx-auto items-center"
        />
      </div>

      <div ref={ref} className="relative mt-16">
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-24" />

        <motion.div
          style={reduce ? undefined : { x }}
          className="flex gap-6 px-4 sm:px-6"
        >
          {TESTIMONIALS.map((t, i) => (
            <article
              key={t.name}
              className="relative w-[88vw] max-w-md shrink-0 overflow-hidden rounded-2xl border border-navy/10 bg-white/70 p-6 shadow-sm backdrop-blur-sm sm:w-[28rem] sm:p-8"
            >
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${ACCENT_BG[t.accent]} to-transparent`}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <Quote className={`h-7 w-7 ${ACCENT_TEXT[t.accent]}`} />
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className="h-3.5 w-3.5 fill-emerald text-emerald"
                      />
                    ))}
                  </div>
                </div>
                <p className="mt-5 text-pretty text-base leading-relaxed text-navy/90 sm:text-lg">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/10 bg-ice font-display text-sm font-semibold">
                      <span className={ACCENT_TEXT[t.accent]}>
                        {t.initials}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-navy">
                        {t.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {t.role} · {t.company}
                      </div>
                    </div>
                  </div>
                  <span
                    className={`hidden rounded-full border border-navy/10 bg-ice/60 px-2.5 py-1 text-[10px] font-medium ${ACCENT_TEXT[t.accent]} sm:inline`}
                  >
                    {t.metric}
                  </span>
                </div>
              </div>
              {/* index watermark */}
              <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-bold text-navy/[0.05]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

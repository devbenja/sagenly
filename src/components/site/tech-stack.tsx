"use client";

import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

type Group = {
  label: string;
  items: string[];
};

const GROUPS: Group[] = [
  {
    label: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Tailwind", "Framer Motion", "Three.js"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Bun", "Prisma", "PostgreSQL", "Redis", "GraphQL"],
  },
  {
    label: "AI / ML",
    items: ["OpenAI", "Anthropic", "LangChain", "pgvector", "PyTorch", "Evals"],
  },
  {
    label: "Infra",
    items: ["AWS", "Vercel", "Docker", "Kubernetes", "Terraform", "Grafana"],
  },
];

export function TechStack() {
  return (
    <section className="relative z-10 px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="07"
          eyebrow="Toolkit"
          title={
            <>
              Boring infrastructure,{" "}
              <span className="gradient-text">sharp tools.</span>
            </>
          }
          description="We pick proven, well-supported tech over hype. Here's the stack most of our platforms ship on."
          align="center"
          className="mx-auto items-center"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((g, i) => (
            <Reveal key={g.label} from="up" delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-white/20 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    {g.label}
                  </span>
                  <span className="font-mono text-xs text-brand">
                    0{i + 1}
                  </span>
                </div>
                <ul className="mt-4 flex flex-col gap-2">
                  {g.items.map((it) => (
                    <li
                      key={it}
                      className="flex items-center gap-2.5 text-sm text-foreground/80 transition-colors group-hover:text-foreground"
                    >
                      <span className="h-1 w-1 rounded-full bg-brand/60" />
                      {it}
                    </li>
                  ))}
                </ul>
                {/* corner glow */}
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand/10 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import { Reveal } from "./reveal";
import { ScrollTitle } from "./scroll-title";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className
      )}
    >
      <Reveal from="up">
        <div className="flex items-center gap-3">
          {index && (
            <span className="font-mono text-xs text-blue">{index}</span>
          )}
          <span className="h-px w-8 bg-gradient-to-r from-blue to-transparent" />
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {eyebrow}
          </span>
        </div>
      </Reveal>
      {/* Title slides in/out horizontally based on scroll direction */}
      <ScrollTitle
        as="h2"
        align={align}
        className={cn(
          "max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight text-balance text-navy sm:text-4xl md:text-5xl",
          align === "center" && "mx-auto"
        )}
      >
        {title}
      </ScrollTitle>
      {description && (
        <Reveal from="up" delay={0.1}>
          <p className="max-w-2xl text-pretty text-base text-muted-foreground sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

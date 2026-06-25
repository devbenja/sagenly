"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Twitter,
  Dribbble,
  ArrowUp,
} from "lucide-react";
import { Reveal } from "./reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";

const COLS = [
  {
    title: "Services",
    links: [
      { label: "Web platforms", href: "#services" },
      { label: "AI products", href: "#services" },
      { label: "Design systems", href: "#services" },
      { label: "Cloud & DevOps", href: "#services" },
      { label: "Mobile apps", href: "#services" },
    ],
  },
  {
    title: "Studio",
    links: [
      { label: "Process", href: "#process" },
      { label: "Selected work", href: "#work" },
      { label: "The team", href: "#team" },
      { label: "Voices", href: "#testimonials" },
      { label: "Start a project", href: "#contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Engineering notes", href: "#contact" },
      { label: "Open source", href: "#contact" },
      { label: "Careers", href: "#contact" },
      { label: "Press kit", href: "#contact" },
      { label: "Privacy", href: "#contact" },
    ],
  },
];

const SOCIALS = [
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Github, label: "GitHub", href: "#" },
  { icon: Dribbble, label: "Dribbble", href: "#" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast({
        title: "Enter a valid email",
        variant: "destructive",
      });
      return;
    }
    setSubscribed(true);
    toast({
      title: "You're on the list",
      description: "Engineering notes, once a month. No fluff.",
    });
    setEmail("");
  };

  return (
    <footer className="relative z-10 mt-auto border-t border-navy/10 bg-white/60 backdrop-blur-xl">
      {/* big CTA strip */}
      <Reveal from="up" amount={0.2}>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="relative overflow-hidden rounded-3xl border border-navy/10 bg-gradient-to-br from-navy to-blue p-8 text-white shadow-lg sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-emerald/20 blur-3xl" />
            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <h3 className="font-display text-3xl font-semibold leading-tight tracking-tight text-balance sm:text-4xl">
                  Got an ambitious idea?{" "}
                  <span className="bg-gradient-to-r from-white to-sky bg-clip-text text-transparent">
                    Let&rsquo;s scope it.
                  </span>
                </h3>
                <p className="mt-3 text-pretty text-white/80">
                  One short call, no pitch deck. You leave with a clearer
                  picture of what to build first — whether or not you work with
                  us.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="h-12 rounded-full bg-white px-7 text-navy hover:bg-ice hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
                >
                  <Link href="#contact">
                    Start a project
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 rounded-full border-white/30 bg-white/10 px-7 text-white hover:bg-white/20"
                >
                  <Link href="#work">See selected work</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* main footer grid */}
      <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
        <div className="grid grid-cols-2 gap-8 border-t border-navy/10 py-12 md:grid-cols-6">
          {/* brand + newsletter */}
          <div className="col-span-2 md:col-span-3">
            <Link href="#top" className="group flex items-center gap-2.5">
              <span className="relative block h-9 w-auto overflow-hidden rounded-lg transition-transform duration-500 group-hover:scale-[1.03]">
                <Image
                  src="/Sage.png"
                  alt="Sagenly software studio"
                  width={132}
                  height={36}
                  className="h-9 w-auto object-contain"
                />
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-pretty text-sm text-muted-foreground">
              A senior software studio. We design, ship, and scale web
              platforms, AI products, and design systems — from first commit to
              global launch.
            </p>

            {/* newsletter */}
            <form onSubmit={onSubscribe} className="mt-6 max-w-sm">
              <label className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Engineering notes, monthly
              </label>
              <div className="mt-2 flex gap-2">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="h-10 rounded-full border-navy/10 bg-white/80"
                />
                <Button
                  type="submit"
                  className="h-10 shrink-0 rounded-full bg-navy px-5 text-white hover:bg-blue"
                >
                  {subscribed ? "Subscribed" : "Join"}
                </Button>
              </div>
            </form>
          </div>

          {/* link columns */}
          {COLS.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                {col.title}
              </h4>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-navy/70 transition-colors hover:text-navy"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* bottom bar */}
        <div className="flex flex-col items-center justify-between gap-6 border-t border-navy/10 py-6 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-muted-foreground sm:justify-start">
            <span>© {new Date().getFullYear()} Sagenly Software Studio Ltd.</span>
            <span className="hidden h-3 w-px bg-navy/15 sm:block" />
            <span>Crafted with care · Remote-first</span>
            <span className="hidden h-3 w-px bg-navy/15 sm:block" />
            <a
              href="#contact"
              className="transition-colors hover:text-navy"
            >
              hello@sagenly.com
            </a>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-navy/10 text-muted-foreground transition-colors hover:border-blue/40 hover:text-blue"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              aria-label="Back to top"
              className="group flex h-9 items-center gap-1.5 rounded-lg border border-navy/10 px-3 text-xs text-muted-foreground transition-colors hover:border-blue/40 hover:text-blue"
            >
              <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
              Top
            </button>
          </div>
        </div>

        {/* oversized wordmark */}
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="pointer-events-none mt-6 select-none overflow-hidden"
        >
          <div className="mask-fade-b bg-gradient-to-b from-navy/[0.07] to-transparent bg-clip-text text-center font-display text-[18vw] font-bold leading-none tracking-tighter text-transparent sm:text-[14vw]">
            Sagenly
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

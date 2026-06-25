"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#team" },
  { label: "Voices", href: "#testimonials" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      {/* Full-width bar */}
      <nav
        className={cn(
          "flex w-full items-center justify-between px-4 py-3 transition-all duration-500 sm:px-6 lg:px-10",
          scrolled
            ? "glass-strong shadow-[0_8px_30px_-12px_rgba(4,44,83,0.18)] border-b border-navy/10"
            : "border-b border-transparent bg-transparent"
        )}
      >
        {/* Logo — full brand image on its navy chip */}
        <Link
          href="#top"
          className="group flex items-center gap-2.5"
          aria-label="Sagenly home"
        >
          <span className="relative block h-9 w-auto overflow-hidden rounded-lg transition-transform duration-500 group-hover:scale-[1.03]">
            <Image
              src="/Sage.png"
              alt="Sagenly software studio"
              width={132}
              height={36}
              priority
              className="h-9 w-auto object-contain"
            />
          </span>
        </Link>

        {/* Desktop links — centered cluster */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="relative rounded-lg px-3.5 py-2 text-sm font-medium text-navy/70 transition-colors hover:text-navy"
              >
                <span className="relative z-10">{l.label}</span>
                <span className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-blue to-sky transition-transform duration-300 hover:scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA + mobile toggle */}
        <div className="flex items-center gap-2">
          <Button
            asChild
            size="sm"
            className="hidden rounded-full bg-blue px-5 text-white hover:bg-navy lg:inline-flex"
          >
            <Link href="#contact">
              Start a project
              <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" />
            </Link>
          </Button>
          <button
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-navy lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-navy/30 backdrop-blur-xl"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-x-4 top-20 rounded-2xl glass-strong p-4"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium text-navy transition-colors hover:bg-ice"
                    >
                      {l.label}
                      <ArrowUpRight className="h-4 w-4 text-blue" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <Button
                asChild
                className="mt-3 w-full rounded-xl bg-blue text-white hover:bg-navy"
                onClick={() => setOpen(false)}
              >
                <Link href="#contact">Start a project</Link>
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

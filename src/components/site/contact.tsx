"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  Clock,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { useToast } from "@/hooks/use-toast";

const PROJECT_TYPES = [
  "Web platform",
  "AI / LLM product",
  "Design system",
  "Mobile app",
  "Cloud / DevOps",
  "Something else",
];

const BUDGETS = [
  "< $25k",
  "$25k – $75k",
  "$75k – $150k",
  "$150k – $400k",
  "$400k+",
];

const RECIPIENT = "lead@sagenly.com";
const SUBJECT = "New project brief — Sagenly";

export function Contact() {
  const [done, setDone] = useState(false);
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    if (!e.currentTarget.checkValidity()) {
      e.preventDefault();
      e.currentTarget.reportValidity();
      return;
    }
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const body = [
      `Name: ${data.get("name") ?? ""}`,
      `Email: ${data.get("email") ?? ""}`,
      `Company: ${data.get("company") ?? ""}`,
      `Project type: ${data.get("projectType") ?? ""}`,
      `Budget: ${data.get("budget") ?? ""}`,
      "",
      "Message:",
      `${data.get("message") ?? ""}`,
    ].join("\n");

    window.location.href = `mailto:${RECIPIENT}?subject=${encodeURIComponent(
      SUBJECT
    )}&body=${encodeURIComponent(body)}`;

    setDone(true);
    toast({
      title: "Opening your email client…",
      description: "Send the pre-filled draft and we'll get back within a business day.",
    });
    form.reset();
    setProjectType("");
    setBudget("");
  };

  return (
    <section
      id="contact"
      className="relative z-10 px-4 py-24 sm:px-6 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Left: pitch + meta */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              index="08"
              eyebrow="Start a project"
              title={
                <>
                  Tell us what you&rsquo;re{" "}
                  <span className="gradient-text">building.</span>
                </>
              }
              description="Send a short brief. A partner — not a sales rep — will read it and reply within one business day with a next step."
            />

            <Reveal from="up" delay={0.15}>
              <div className="mt-8 flex flex-col gap-4">
                <MetaRow
                  icon={Mail}
                  label="Email"
                  value="lead@sagenly.com"
                  href={`mailto:${RECIPIENT}`}
                />
                <MetaRow
                  icon={Clock}
                  label="Response time"
                  value="< 1 business day"
                />
                <MetaRow
                  icon={MapPin}
                  label="Studios"
                  value="Remote-first · Lisbon · Singapore"
                />
                <MetaRow
                  icon={Calendar}
                  label="Next opening"
                  value="In ~3 weeks"
                />
              </div>
            </Reveal>

            <Reveal from="up" delay={0.2}>
              <div className="mt-8 rounded-2xl border border-navy/10 bg-white/70 p-5 shadow-sm backdrop-blur-sm">
                <p className="text-sm text-muted-foreground">
                  Prefer async? Book a{" "}
                  <span className="font-medium text-navy">
                    25-minute scoping call
                  </span>{" "}
                  and we&rsquo;ll come with questions, not a pitch.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-4 w-full rounded-full border-navy/15 bg-white/60 hover:bg-white"
                >
                  <a href={`mailto:${RECIPIENT}?subject=${encodeURIComponent("Scoping call request")}`}>
                    Book a scoping call
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal from="up" delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-navy/10 bg-white/70 p-6 shadow-sm backdrop-blur-md sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-emerald/10 blur-3xl" />

              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-blue/30 bg-blue/10">
                      <CheckCircle2 className="h-8 w-8 text-blue" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-navy">
                      Draft opened.
                    </h3>
                    <p className="mt-2 max-w-sm text-pretty text-muted-foreground">
                      Hit send in your email client and we&rsquo;ll get back within one business day.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6 rounded-full border-navy/15 bg-white/60 hover:bg-white"
                      onClick={() => setDone(false)}
                    >
                      Send another
                    </Button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="relative flex flex-col gap-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field label="Your name">
                        <Input
                          name="name"
                          required
                          minLength={2}
                          placeholder="Jordan Lee"
                          className="h-11 rounded-xl border-navy/10 bg-white/80"
                        />
                      </Field>
                      <Field label="Email">
                        <Input
                          name="email"
                          type="email"
                          required
                          placeholder="jordan@company.com"
                          className="h-11 rounded-xl border-navy/10 bg-white/80"
                        />
                      </Field>
                    </div>

                    <Field label="Company (optional)">
                      <Input
                        name="company"
                        placeholder="Acme Inc."
                        className="h-11 rounded-xl border-navy/10 bg-white/80"
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field label="Project type">
                        <input type="hidden" name="projectType" value={projectType} required />
                        <Select
                          value={projectType}
                          onValueChange={setProjectType}
                        >
                          <SelectTrigger className="h-11 rounded-xl border-navy/10 bg-white/80">
                            <SelectValue placeholder="Choose one" />
                          </SelectTrigger>
                          <SelectContent>
                            {PROJECT_TYPES.map((t) => (
                              <SelectItem key={t} value={t}>
                                {t}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                      <Field label="Budget">
                        <input type="hidden" name="budget" value={budget} required />
                        <Select
                          value={budget}
                          onValueChange={setBudget}
                        >
                          <SelectTrigger className="h-11 rounded-xl border-navy/10 bg-white/80">
                            <SelectValue placeholder="Choose one" />
                          </SelectTrigger>
                          <SelectContent>
                            {BUDGETS.map((b) => (
                              <SelectItem key={b} value={b}>
                                {b}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </Field>
                    </div>

                    <Field label="What are you building?">
                      <Textarea
                        name="message"
                        required
                        minLength={20}
                        rows={5}
                        placeholder="A few sentences on the problem, who it's for, and any timeline or constraints. Links welcome."
                        className="rounded-xl border-navy/10 bg-white/80"
                      />
                    </Field>

                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                      <p className="text-xs text-muted-foreground">
                        We reply to every serious brief — usually within a few
                        hours.
                      </p>
                      <Button
                        type="submit"
                        className="h-11 w-full rounded-full bg-blue px-7 text-white hover:bg-navy hover:shadow-[0_0_30px_rgba(24,95,165,0.35)] sm:w-auto"
                      >
                        Send brief
                        <ArrowUpRight className="ml-1.5 h-4 w-4" />
                      </Button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}

function MetaRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-center gap-4 rounded-xl border border-navy/10 bg-white/70 p-4 shadow-sm transition-colors hover:border-blue/30">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-navy/10 bg-blue/10">
        <Icon className="h-4 w-4 text-blue" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="text-sm font-medium text-navy">{value}</div>
      </div>
    </div>
  );
  if (href) return <a href={href}>{content}</a>;
  return content;
}

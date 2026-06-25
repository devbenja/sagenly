"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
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

const schema = z.object({
  name: z.string().min(2, "Tell us your name"),
  email: z.string().email("A valid email, please"),
  company: z.string().optional(),
  projectType: z.string().min(1, "Pick one"),
  budget: z.string().min(1, "Pick one"),
  message: z.string().min(20, "A few more sentences help us prepare"),
});

type FormValues = z.infer<typeof schema>;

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

export function Contact() {
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const { toast } = useToast();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      projectType: "",
      budget: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setDone(true);
      toast({
        title: "Brief received",
        description: "We'll reply within one business day.",
      });
      reset();
    } catch {
      toast({
        title: "Something went wrong",
        description: "Please try again or email hello@axiom.studio.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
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
                  value="hello@axiom.studio"
                  href="mailto:hello@axiom.studio"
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
              <div className="mt-8 rounded-2xl border border-white/10 bg-card/40 p-5 backdrop-blur-sm">
                <p className="text-sm text-muted-foreground">
                  Prefer async? Book a{" "}
                  <span className="font-medium text-foreground">
                    25-minute scoping call
                  </span>{" "}
                  and we&rsquo;ll come with questions, not a pitch.
                </p>
                <Button
                  asChild
                  variant="outline"
                  className="mt-4 w-full rounded-full border-white/15 bg-white/5 hover:bg-white/10"
                >
                  <a href="#contact">
                    Book a scoping call
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal from="up" delay={0.1}>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-card/50 p-6 backdrop-blur-md sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/15 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-magenta/10 blur-3xl" />

              <AnimatePresence mode="wait">
                {done ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="relative flex min-h-[420px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-brand/30 bg-brand/10">
                      <CheckCircle2 className="h-8 w-8 text-brand" />
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold">
                      Brief received.
                    </h3>
                    <p className="mt-2 max-w-sm text-pretty text-muted-foreground">
                      Thanks — we&rsquo;ve got it. A partner will read your brief
                      and reply within one business day.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-6 rounded-full border-white/15 bg-white/5 hover:bg-white/10"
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
                    onSubmit={handleSubmit(onSubmit)}
                    className="relative flex flex-col gap-5"
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field label="Your name" error={errors.name?.message}>
                        <Input
                          {...register("name")}
                          placeholder="Jordan Lee"
                          className="h-11 rounded-xl border-white/10 bg-background/60"
                        />
                      </Field>
                      <Field label="Email" error={errors.email?.message}>
                        <Input
                          {...register("email")}
                          type="email"
                          placeholder="jordan@company.com"
                          className="h-11 rounded-xl border-white/10 bg-background/60"
                        />
                      </Field>
                    </div>

                    <Field
                      label="Company (optional)"
                      error={errors.company?.message}
                    >
                      <Input
                        {...register("company")}
                        placeholder="Acme Inc."
                        className="h-11 rounded-xl border-white/10 bg-background/60"
                      />
                    </Field>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <Field
                        label="Project type"
                        error={errors.projectType?.message}
                      >
                        <Select
                          value={watch("projectType")}
                          onValueChange={(v) =>
                            setValue("projectType", v, {
                              shouldValidate: true,
                            })
                          }
                        >
                          <SelectTrigger className="h-11 rounded-xl border-white/10 bg-background/60">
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
                      <Field label="Budget" error={errors.budget?.message}>
                        <Select
                          value={watch("budget")}
                          onValueChange={(v) =>
                            setValue("budget", v, {
                              shouldValidate: true,
                            })
                          }
                        >
                          <SelectTrigger className="h-11 rounded-xl border-white/10 bg-background/60">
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

                    <Field
                      label="What are you building?"
                      error={errors.message?.message}
                    >
                      <Textarea
                        {...register("message")}
                        rows={5}
                        placeholder="A few sentences on the problem, who it's for, and any timeline or constraints. Links welcome."
                        className="rounded-xl border-white/10 bg-background/60"
                      />
                    </Field>

                    <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                      <p className="text-xs text-muted-foreground">
                        We reply to every serious brief — usually within a few
                        hours.
                      </p>
                      <Button
                        type="submit"
                        disabled={submitting}
                        className="h-11 w-full rounded-full bg-brand px-7 text-brand-foreground hover:bg-brand/90 hover:shadow-[0_0_30px_oklch(0.82_0.19_145/50%)] sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="mr-1.5 h-4 w-4 animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send brief
                            <ArrowUpRight className="ml-1.5 h-4 w-4" />
                          </>
                        )}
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
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </Label>
      {children}
      {error && (
        <p className="text-xs text-destructive">{error}</p>
      )}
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
    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-card/40 p-4 transition-colors hover:border-white/20">
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-brand/10">
        <Icon className="h-4 w-4 text-brand" />
      </div>
      <div>
        <div className="text-[11px] uppercase tracking-wider text-muted-foreground">
          {label}
        </div>
        <div className="text-sm font-medium text-foreground">{value}</div>
      </div>
    </div>
  );
  if (href) return <a href={href}>{content}</a>;
  return content;
}

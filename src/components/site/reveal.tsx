"use client";

import {
  motion,
  useScroll,
  useTransform,
  type Variants,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode, type CSSProperties } from "react";

/* ------------------------------------------------------------------ */
/* Reveal — scroll-triggered entrance that re-triggers on scroll up.  */
/* ------------------------------------------------------------------ */

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** delay in seconds */
  delay?: number;
  /** direction the content travels from */
  from?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  amount?: number;
  once?: boolean;
  style?: CSSProperties;
  as?: "div" | "section" | "li" | "span" | "h2" | "p";
};

const dirOffset = (from: RevealProps["from"], d: number) => {
  switch (from) {
    case "up":
      return { x: 0, y: d };
    case "down":
      return { x: 0, y: -d };
    case "left":
      return { x: d, y: 0 };
    case "right":
      return { x: -d, y: 0 };
    default:
      return { x: 0, y: 0 };
  }
};

export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  distance = 28,
  amount = 0.25,
  once = false,
  style,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const off = dirOffset(from, distance);

  const variants: Variants = {
    hidden: {
      opacity: 0,
      x: off.x,
      y: off.y,
      filter: "blur(8px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.7,
        delay,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const MotionTag = motion[as] as typeof motion.div;

  if (reduce) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </MotionTag>
  );
}

/* ------------------------------------------------------------------ */
/* Stagger — container that staggers its direct Reveal/children.       */
/* ------------------------------------------------------------------ */

export function Stagger({
  children,
  className,
  amount = 0.2,
  once = false,
  style,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  once?: boolean;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  return (
    <motion.div
      className={className}
      style={style}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.09, delayChildren: 0.05 },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

export function StaggerItem({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const reduce = useReducedMotion();
  if (reduce)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  return (
    <motion.div className={className} style={style} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Parallax — moves its content on Y based on its own scroll position. */
/* Pass speed < 1 for slower-than-scroll (background feel), > 1 for   */
/* faster-than-scroll (foreground feel). Negative inverts direction.  */
/* ------------------------------------------------------------------ */

export function Parallax({
  children,
  className,
  speed = 0.3,
  style,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);
  const yScaled = useTransform(y, (v) => {
    const n = parseFloat(v);
    return `${(n * speed).toFixed(2)}%`;
  });

  if (reduce)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );

  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ y: yScaled }}>{children}</motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* ScaleOnScroll — subtly scales + rotates content as it crosses view  */
/* ------------------------------------------------------------------ */

export function ScaleOnScroll({
  children,
  className,
  style,
  from = 0.9,
  to = 1.05,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  from?: number;
  to?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [from, 1, to]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-2, 2]);

  if (reduce)
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );

  return (
    <div ref={ref} className={className} style={style}>
      <motion.div style={{ scale, rotate }}>{children}</motion.div>
    </div>
  );
}

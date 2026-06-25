"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * ScrollTitle — a heading that slides in from one side and out the other,
 * with the side determined automatically by scroll direction.
 *
 *  - Scrolling DOWN  : enters from the RIGHT (bottom of viewport),
 *                      exits to the LEFT  (top of viewport)
 *  - Scrolling UP    : enters from the LEFT  (top of viewport),
 *                      exits to the RIGHT (bottom of viewport)
 *
 * The horizontal offset is a function of the element's viewport progress
 * alone (+offset at the bottom edge, 0 at center, -offset at the top edge),
 * so the apparent direction flips automatically with scroll direction.
 *
 * Timing: the slide + fade is confined to the FIRST and LAST ~10% of the
 * viewport traversal. Across the broad central band (~10%→~90%) the title
 * sits at x=0 with full opacity — i.e. it reaches its resting place almost
 * immediately after entering and stays put until just before it leaves.
 * This keeps titles readable the moment they're on screen (no early
 * disappearing) while preserving the directional appear/disappear effect.
 */
export function ScrollTitle({
  children,
  className,
  distance,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  /** Horizontal slide distance in px. Defaults to a responsive value. */
  distance?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Responsive distance: smaller on narrow screens so the slide never feels
  // excessive on mobile.
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 640px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const effectiveDistance = distance ?? (isMobile ? 64 : 140);

  // Element's progress through the viewport: 0 = entering bottom,
  // 0.5 = centered, 1 = leaving top.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Horizontal travel, confined to the edges: slide in over the first 12%,
  // stationary (x=0) across the readable band, slide out over the last 12%.
  const x = useTransform(
    scrollYProgress,
    [0, 0.12, 0.88, 1],
    [effectiveDistance, 0, 0, -effectiveDistance]
  );

  // Opacity: fade in over the first 10%, full across the middle, fade out
  // over the last 10%.
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  if (reduce) {
    const StaticTag = Tag as React.ElementType;
    return (
      <StaticTag ref={ref as never} className={className}>
        {children}
      </StaticTag>
    );
  }

  const MotionTag = motion[Tag];

  return (
    <MotionTag
      ref={ref as never}
      style={{ x, opacity }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

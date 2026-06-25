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
 * Timing: the slide spans the FIRST ~35% and LAST ~35% of the viewport
 * traversal, with a ~30% resting band in the middle where the title sits
 * at x=0. This makes the motion slow and clearly visible from the moment
 * a title enters (not just a flicker at the edges / near the navbar),
 * while still letting it settle and stay readable across the reading zone.
 * Opacity fades in quickly (first ~10%) and out only at the very end, so
 * the title stays opaque while it slides — you see an opaque title drifting
 * into place rather than disappearing early.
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

  const effectiveDistance = distance ?? (isMobile ? 84 : 170);

  // Element's progress through the viewport: 0 = entering bottom,
  // 0.5 = centered, 1 = leaving top.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Horizontal travel: slide in over the first 35%, rest at x=0 across the
  // middle 30% (35%→65%), slide out over the last 35%. Slower + earlier than
  // a thin edge band, so the motion is noticeable in both scroll directions.
  const x = useTransform(
    scrollYProgress,
    [0, 0.35, 0.65, 1],
    [effectiveDistance, 0, 0, -effectiveDistance]
  );

  // Opacity: fade in quickly over the first 10% (title is near the bottom,
  // just entering), full across the broad middle, fade out only over the
  // last 10%. The title stays opaque while it slides into place.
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

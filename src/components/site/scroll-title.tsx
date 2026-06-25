"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { useRef, type ReactNode } from "react";

/**
 * ScrollTitle — a heading that slides in from one side and out the other,
 * with the side determined automatically by scroll direction.
 *
 *  - Scrolling DOWN  : enters from the RIGHT (bottom of viewport),
 *                      exits to the LEFT  (top of viewport)
 *  - Scrolling UP    : enters from the LEFT  (top of viewport),
 *                      exits to the RIGHT (bottom of viewport)
 *
 * This direction-awareness falls out of the element's viewport position
 * alone: the horizontal offset is a function of scroll progress
 * (+offset at the bottom edge, 0 at center, -offset at the top edge), so
 * the side the title appears from is simply whichever edge it enters —
 * which is governed by scroll direction. It also fades in near the center
 * and fades out near the edges, so titles genuinely "appear and disappear"
 * as you scroll past them in either direction. Layout space is preserved
 * (only transforms/opacity move), so the page flow never collapses.
 */
export function ScrollTitle({
  children,
  className,
  distance = 140,
  as: Tag = "h2",
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  // Element's progress through the viewport: 0 = entering bottom,
  // 0.5 = centered, 1 = leaving top.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Horizontal travel: +distance at the bottom edge (entering from right
  // when scrolling down), 0 at center, -distance at the top edge (exiting
  // left when scrolling down). Scrolling up reverses which edge is the
  // entry/exit, so the apparent direction flips automatically.
  const x = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [distance, 0, -distance]
  );

  // Opacity: fade in on entry, full while centered, fade out on exit.
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.18, 0.42, 0.58, 0.82, 1],
    [0, 1, 1, 1, 1, 0]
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

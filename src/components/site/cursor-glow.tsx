"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Subscribe to the (pointer: fine) media query the React-recommended way
 * (useSyncExternalStore) so we never call setState synchronously inside an
 * effect body. Returns false during SSR.
 */
function useFinePointer() {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia("(pointer: fine)");
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(pointer: fine)").matches,
    () => false
  );
}

/**
 * A soft glow that follows the cursor (desktop / fine-pointer only).
 * Adds a sense of interactivity to the dark canvas. Hidden on touch
 * devices and when the user prefers reduced motion.
 */
export function CursorGlow() {
  const reduce = useReducedMotion();
  const finePointer = useFinePointer();
  const enabled = !reduce && finePointer;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;

    let raf = 0;
    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    const onMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    const loop = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${cx - 300}px, ${
          cy - 300
        }px, 0)`;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[55] h-[600px] w-[600px] rounded-full opacity-50 blur-[100px]"
      style={{
        background:
          "radial-gradient(circle at center, oklch(0.82 0.19 145 / 0.18), oklch(0.8 0.16 70 / 0.08) 40%, transparent 70%)",
      }}
    />
  );
}

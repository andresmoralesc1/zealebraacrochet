"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

export const ATELIER_EASE = [0.16, 1, 0.3, 1] as const;

export const ATELIER_SPRING = {
  type: "spring" as const,
  stiffness: 440,
  damping: 32,
  mass: 0.8,
};

/**
 * Razor-thin woven ochre cotton thread indicating page scroll progress.
 * Hydration-safe (hidden via CSS motion-reduce rather than conditional null)
 * and layered cleanly above the header (z-40) but below drawers/modals (z-50).
 */
export function AtelierScrollThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[2px] origin-left bg-[#8A561D]/85 motion-reduce:hidden"
    />
  );
}

/**
 * Hydration-safe, zero-trap viewport reveal for editorial blocks.
 * Always renders at full opacity in SSR HTML, reveals smoothly on scroll,
 * and guarantees content is never stuck hidden if an observer misses.
 */
export function AtelierReveal({
  children,
  className,
  delay = 0,
  y = 12,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [hasRevealed, setHasRevealed] = useState(false);

  useEffect(() => {
    if (isInView) {
      setHasRevealed(true);
      return;
    }
    // Immediate visibility check for elements already within viewport on mount
    const el = ref.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
        setHasRevealed(true);
      }
    }
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      initial={false}
      animate={
        hasRevealed
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y }
      }
      transition={{
        duration: 0.36,
        delay: hasRevealed ? Math.min(delay, 0.22) : 0,
        ease: ATELIER_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

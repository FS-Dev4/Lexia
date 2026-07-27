"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
};

/**
 * Scroll-triggered fade + rise reveal.
 * Wraps children in a motion.div that animates once when it enters the viewport.
 * Respects prefers-reduced-motion via Framer Motion's built-in handling combined
 * with the global CSS override in globals.css.
 */
export default function Reveal({ children, delay = 0, className = "", y = 28 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.16, 0.8, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}

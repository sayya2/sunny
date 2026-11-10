"use client";

import { motion, useReducedMotion } from "motion/react";
import { motionTokens } from "@/app/lib/motionTokens";

const nav = typeof navigator !== "undefined"
  ? (navigator as Navigator & { deviceMemory?: number })
  : undefined;
const isLowEnd = nav !== undefined && (
  (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
  (nav.deviceMemory === undefined && nav.hardwareConcurrency <= 4)
);

export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const duration = isLowEnd ? 0.2 : motionTokens.duration.normal;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.md }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: motionTokens.easing.smooth }}
    >
      {children}
    </motion.div>
  );
}

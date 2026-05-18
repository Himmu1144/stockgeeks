"use client";

import { motion, type HTMLMotionProps } from "motion/react";

// Subtle fade-up when an element enters the viewport.
// One-shot only. Respects prefers-reduced-motion via Motion's
// reduced-motion handling automatically.
type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  distance?: number;
};

export function InView({
  delay = 0,
  distance = 14,
  children,
  ...rest
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

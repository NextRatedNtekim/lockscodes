"use client";
import { motion } from "motion/react";
import { ease } from "@/lib/cn";

/** Slides a block of text up out of a mask when it scrolls into view. One line per child. */
export function MaskLines({
  lines, className, delay = 0, as: Tag = "h2",
}: { lines: string[]; className?: string; delay?: number; as?: "h1" | "h2" | "h3" | "p" }) {
  return (
    <Tag className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} aria-hidden className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Simple fade + rise for supporting copy and blocks. */
export function Rise({
  children, delay = 0, className, y = 24,
}: { children: React.ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

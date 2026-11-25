"use client";
import { motion } from "motion/react";
import { Code2 } from "lucide-react";
import { siteConfig } from "@/content/site";

/** Rotating text ring around a Lucide mark: the portrait stand-in. */
export function FounderBadge() {
  const text = `Founder: ${siteConfig.brand.founder}. ${siteConfig.brand.name}. `;
  return (
    <div className="relative h-44 w-44 shrink-0 md:h-56 md:w-56" aria-hidden>
      <motion.svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" animate={{ rotate: 360 }} transition={{ duration: 26, ease: "linear", repeat: Infinity }}>
        <defs><path id="badge-ring" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" /></defs>
        <text className="fill-paper/60 text-[14px]" style={{ letterSpacing: "0.18em" }}><textPath href="#badge-ring">{text.repeat(2)}</textPath></text>
      </motion.svg>
      <motion.span animate={{ scale: [1, 1.07, 1] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }} className="absolute inset-[27%] grid place-items-center rounded-full bg-lime text-black"><Code2 size={40} /></motion.span>
    </div>
  );
}

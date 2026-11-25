"use client";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";
import { MaskLines } from "@/components/ui/Reveal";
import { ease } from "@/lib/cn";

export function CurrentFocus() {
  const c = siteConfig.home.currentFocus;
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-28 md:py-40">
      <MaskLines lines={[c.title]} className="h-section mb-14" />
      <ul>
        {c.items.map((item, i) => (
          <li key={item} className="relative py-7 md:py-9">
            <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-paper/20" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 1.2, ease, delay: i * 0.06 }} />
            <motion.p className="max-w-[34ch] font-serif text-2xl leading-snug md:max-w-none md:text-4xl" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 0.9, ease, delay: 0.1 + i * 0.06 }}>
              {item}
            </motion.p>
          </li>
        ))}
        <li aria-hidden className="h-px bg-paper/20" />
      </ul>
    </section>
  );
}

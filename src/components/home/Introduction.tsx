"use client";
import { motion } from "motion/react";
import { siteConfig } from "@/content/site";
import { MaskLines } from "@/components/ui/Reveal";
import { ScrollWords } from "@/components/ui/ScrollWords";
import { ease } from "@/lib/cn";

export function Introduction() {
  const { title, statement, highlights } = siteConfig.home.introduction;
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-28 md:py-44">
      <MaskLines lines={[title]} className="h-section mb-14 max-w-[16ch]" />
      <ScrollWords text={statement} className="font-serif text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.18] tracking-tight md:max-w-[34ch] lg:max-w-[40ch]" />
      <ul className="mt-20 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <li key={h} className="relative pb-6 pt-5 text-[15px] text-paper/80">
            <motion.span aria-hidden className="absolute inset-x-0 top-0 h-px origin-left bg-paper/25" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.1, ease, delay: i * 0.1 }} />
            {h}
          </li>
        ))}
      </ul>
    </section>
  );
}

"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function Founder() {
  const f = siteConfig.home.founderSection;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", "-38%"]);
  const word = siteConfig.brand.name;
  return (
    <section ref={ref} className="relative overflow-hidden border-y border-line py-28 md:py-44">
      <motion.div aria-hidden style={{ x }} className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap font-serif text-[clamp(10rem,32vw,30rem)] leading-none text-transparent" >
        <span style={{ WebkitTextStroke: "1px rgb(242 240 233 / 0.16)" }}>{word} {word}</span>
      </motion.div>
      <div className="relative mx-auto w-full max-w-6xl px-6">
        <MaskLines lines={[f.title]} className="h-section max-w-[14ch]" />
        <Rise delay={0.2} className="mt-8"><p className="prose-lg">{f.description}</p></Rise>
        <Rise delay={0.3} className="mt-10"><ButtonLink href={f.cta.href} variant="light">{f.cta.label}</ButtonLink></Rise>
      </div>
    </section>
  );
}

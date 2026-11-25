"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { siteConfig } from "@/content/site";
import { iconMap } from "@/components/ui/icons";
import { MaskLines, Rise } from "@/components/ui/Reveal";

type Item = (typeof siteConfig.home.capabilities.items)[number];

/** Each row sharpens into focus as it crosses the middle of the screen. */
function Row({ item }: { item: Item }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.35"] });
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0.18, 1, 0.55]);
  const x = useTransform(scrollYProgress, [0, 0.45], [36, 0]);
  const Icon = iconMap[item.icon];
  return (
    <motion.li ref={ref} style={{ opacity, x }} className="flex gap-6 border-t border-line py-10 first:border-t-0 first:pt-0 md:gap-8 md:py-14">
      <span className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-lime text-black"><Icon size={22} /></span>
      <div>
        <h3 className="font-serif text-3xl leading-tight md:text-5xl">{item.title}</h3>
        <p className="mt-4 max-w-[50ch] text-[17px] leading-relaxed text-paper/65">{item.description}</p>
      </div>
    </motion.li>
  );
}

export function Capabilities() {
  const c = siteConfig.home.capabilities;
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.4fr] md:gap-20 md:py-36">
      <div className="md:sticky md:top-32 md:self-start">
        <MaskLines lines={[c.title]} className="h-section" />
        <Rise delay={0.2} className="mt-5"><p className="prose-lg max-w-[30ch]">{c.description}</p></Rise>
      </div>
      <ul>{c.items.map((item) => <Row key={item.title} item={item} />)}</ul>
    </section>
  );
}

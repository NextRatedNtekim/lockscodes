"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { siteConfig } from "@/content/site";
import { MaskLines } from "@/components/ui/Reveal";
import { ease } from "@/lib/cn";

type Entry = (typeof siteConfig.experience.timeline)[number];

function when(e: { startDate: string; endDate: string; current: boolean }) {
  if (e.startDate && (e.endDate || e.current)) return `${e.startDate} to ${e.current ? "present" : e.endDate}`;
  return e.current ? "Present" : "";
}

function Item({ e }: { e: Entry }) {
  const meta = [when(e), e.type, e.location].filter(Boolean).join(", ");
  return (
    <motion.li initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 1, ease }} className="relative pb-20 pl-10 last:pb-0 md:pl-16">
      <span aria-hidden className="absolute left-0 top-3 h-3 w-3 -translate-x-[5.5px] rounded-full bg-lime ring-8 ring-ink" />
      <p className="text-sm text-paper/45">{meta}</p>
      <h3 className="mt-2 font-serif text-3xl md:text-5xl">{e.position}</h3>
      <p className="mt-1 text-lg text-paper/70">{e.company}</p>
      <p className="prose-lg mt-5 max-w-[52ch]">{e.description}</p>
      {e.responsibilities.length > 0 && (
        <ul className="mt-6 max-w-[56ch] space-y-2 text-[15px] text-paper/70">
          {e.responsibilities.map((r) => <li key={r} className="flex gap-3"><span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-paper/40" />{r}</li>)}
        </ul>
      )}
      {e.technologies.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-2">{e.technologies.map((t) => <li key={t} className="rounded-full border border-white/12 px-3 py-1.5 text-sm text-paper/70">{t}</li>)}</ul>
      )}
    </motion.li>
  );
}

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-12 md:py-20">
      <MaskLines lines={["Where I've worked"]} className="h-section mb-16" />
      <div ref={ref} className="relative ml-1.5">
        <span aria-hidden className="absolute left-0 top-0 h-full w-px bg-line" />
        <motion.span aria-hidden style={{ scaleY }} className="absolute left-0 top-0 h-full w-px origin-top bg-lime" />
        <ol>{siteConfig.experience.timeline.map((e) => <Item key={e.id} e={e} />)}</ol>
      </div>
    </section>
  );
}

"use client";
import { motion } from "motion/react";
import { MaskLines } from "@/components/ui/Reveal";
import { ease } from "@/lib/cn";

export function Skills({ title, categories }: { title: string; categories: { name: string; items: string[] }[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-36">
      <MaskLines lines={[title]} className="h-section mb-16" />
      <div className="space-y-px">
        {categories.filter((c) => c.items.length).map((c) => (
          <div key={c.name} className="grid gap-4 border-t border-line py-7 md:grid-cols-[0.5fr_1.5fr]">
            <h3 className="font-serif text-2xl">{c.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {c.items.map((it, i) => (
                <motion.li key={it} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 0.6, ease, delay: i * 0.03 }} className="rounded-full border border-white/12 px-4 py-2 text-sm text-paper/75">
                  {it}
                </motion.li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

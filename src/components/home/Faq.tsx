"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { siteConfig } from "@/content/site";
import { MaskLines } from "@/components/ui/Reveal";
import { ease } from "@/lib/cn";

export function Faq() {
  const { title, items } = siteConfig.home.faq;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.4fr] md:gap-20 md:py-36">
      <div className="md:sticky md:top-32 md:self-start"><MaskLines lines={["Frequently", "asked questions"]} className="h-section" /></div>
      <div className="border-t border-line" aria-label={title}>
        {items.map(({ q, a }, i) => (
          <motion.div key={q} className="border-b border-line" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-5%" }} transition={{ duration: 0.8, ease, delay: i * 0.05 }}>
            <h3>
              <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} aria-controls={`faq-${i}`} className="flex w-full items-center justify-between gap-6 py-6 text-left font-serif text-2xl md:text-3xl">
                {q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} transition={{ duration: 0.3, ease }} className="shrink-0 text-lime"><Plus size={26} /></motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div id={`faq-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="prose-lg pb-7">{a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

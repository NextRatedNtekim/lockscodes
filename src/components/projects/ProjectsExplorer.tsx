"use client";
import { useCallback, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { siteConfig, type Project } from "@/content/site";
import { ProjectCard } from "./ProjectCard";
import { ProjectSheet } from "./ProjectSheet";
import { cn } from "@/lib/cn";

export function ProjectsExplorer() {
  const { categories, items } = siteConfig.projects;
  const [filter, setFilter] = useState("All");
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const close = useCallback(() => setOpenIdx(null), []);
  const shown = filter === "All" ? items : items.filter((p) => p.filters.includes(filter));

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-16">
      <LayoutGroup>
        <div role="tablist" aria-label="Filter projects" className="mb-14 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} role="tab" aria-selected={filter === c} onClick={() => setFilter(c)} className={cn("relative rounded-full px-5 py-2.5 text-sm transition-colors", filter === c ? "text-black" : "border border-white/15 text-paper/70 hover:border-white/40")}>
              {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
        <motion.ul layout className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">{shown.map((p, i) => <ProjectCard key={p.id} p={p} index={i} onOpen={(proj: Project) => setOpenIdx(shown.findIndex((x) => x.id === proj.id))} />)}</AnimatePresence>
        </motion.ul>
      </LayoutGroup>
      <ProjectSheet projects={shown} index={openIdx} onIndex={setOpenIdx} onClose={close} />
    </section>
  );
}

"use client";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { Skeleton } from "@/components/ui/Skeleton";
import { ease } from "@/lib/cn";

export function ProjectCard({ p, index, onOpen }: { p: Project; index: number; onOpen: (p: Project) => void }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.9, ease, delay: (index % 2) * 0.08 }}
    >
      <button onClick={() => onOpen(p)} className="group block w-full text-left" aria-label={`Open details for ${p.name}`}>
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl border border-line bg-white/[.03]">
          <SafeImage src={p.thumbnail} alt={`${p.name} screenshot`} sizes="(min-width:768px) 560px, 92vw" className="group-hover:scale-[1.04]" />
          <span className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-lime text-black opacity-0 transition-opacity duration-300 group-hover:opacity-100"><ArrowUpRight /></span>
          {p.status === "In Development" && <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-xs text-lime backdrop-blur">In development</span>}
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="font-serif text-3xl leading-tight">{p.name}</h3>
            <p className="mt-1 max-w-[36ch] text-paper/55">{p.tagline}</p>
          </div>
          <p className="hidden shrink-0 text-sm text-paper/40 sm:block">{p.type}</p>
        </div>
      </button>
    </motion.li>
  );
}

export function ProjectsGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div aria-hidden className="grid gap-x-8 gap-y-14 md:grid-cols-2">
      {Array.from({ length: count }, (_, i) => (
        <div key={i}>
          <Skeleton className="aspect-[5/4] rounded-2xl" />
          <Skeleton className="mt-5 h-8 w-2/3" />
          <Skeleton className="mt-3 h-4 w-1/2" />
        </div>
      ))}
    </div>
  );
}

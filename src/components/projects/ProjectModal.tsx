"use client";
import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Github, X } from "lucide-react";
import type { Project } from "@/content/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { ease } from "@/lib/cn";

export function ProjectModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  useEffect(() => {
    if (!project) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div key="backdrop" className="fixed inset-0 z-[70] flex items-end justify-center bg-black/70 backdrop-blur-sm md:items-center md:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-modal="true" aria-label={project.name} onClick={(e) => e.stopPropagation()}
            initial={{ y: "12%", opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: "8%", opacity: 0 }} transition={{ duration: 0.6, ease }}
            className="relative max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-line bg-[#0e0e0d] md:rounded-3xl">
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/60 backdrop-blur hover:bg-lime hover:text-black"><X size={20} /></button>
            <div className="relative aspect-[16/9] w-full"><SafeImage src={project.thumbnail} alt={`${project.name} screenshot`} sizes="(min-width:1024px) 896px, 100vw" /></div>
            <div className="grid gap-10 p-6 md:grid-cols-[1.4fr_1fr] md:p-10">
              <div>
                <h3 className="font-serif text-4xl md:text-5xl">{project.name}</h3>
                <p className="mt-4 text-[17px] leading-relaxed text-paper/70">{project.description}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[15px] font-semibold text-black hover:bg-white">{project.liveLabel || "Visit site"}<ArrowUpRight size={17} /></a>}
                  {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[15px] hover:border-lime hover:text-lime"><Github size={17} />Source</a>}
                </div>
              </div>
              <div className="space-y-8 text-[15px]">
                <dl className="grid grid-cols-2 gap-4">
                  {[["Role", project.role], ["Type", project.type], ["Status", project.status]].map(([k, v]) => (<div key={k} className="border-t border-line pt-3"><dt className="text-paper/45">{k}</dt><dd className="mt-1">{v}</dd></div>))}
                </dl>
                {project.highlights.length > 0 && (<div><h4 className="mb-3 text-paper/45">What it does</h4><ul className="space-y-2 text-paper/80">{project.highlights.map((h) => <li key={h}>{h}</li>)}</ul></div>)}
                <div><h4 className="mb-3 text-paper/45">Built with</h4><ul className="flex flex-wrap gap-2">{project.technologies.map((t) => <li key={t} className="rounded-full border border-white/12 px-3 py-1.5 text-sm text-paper/75">{t}</li>)}</ul></div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

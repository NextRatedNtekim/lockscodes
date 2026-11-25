"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github, X } from "lucide-react";
import type { Project } from "@/content/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { ease } from "@/lib/cn";

function useIsDesktop() {
  const [d, setD] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setD(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return d;
}

/** Project details. A side sheet on desktop, a bottom sheet on phones, with prev/next. */
export function ProjectSheet({ projects, index, onIndex, onClose }: { projects: Project[]; index: number | null; onIndex: (i: number) => void; onClose: () => void }) {
  const desktop = useIsDesktop();
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const open = index !== null && projects[index];
  const p = open ? projects[index!] : null;
  const total = projects.length;

  useEffect(() => {
    if (index === null) return;
    const go = (d: number) => onIndex((index + d + total) % total);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [index, total, onIndex, onClose]);

  useEffect(() => { if (index !== null) closeBtn.current?.focus({ preventScroll: true }); }, [index === null]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [index]);

  const slide = desktop ? { x: "100%" } : { y: "100%" };
  return (
    <AnimatePresence>
      {p && (
        <div className="fixed inset-0 z-[70]">
          <motion.div className="absolute inset-0 bg-black/65" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} onClick={onClose} />
          <motion.aside role="dialog" aria-modal="true" aria-label={p.name}
            initial={slide} animate={{ x: 0, y: 0 }} exit={slide} transition={{ duration: 0.6, ease }}
            className="absolute bottom-0 right-0 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-[1.75rem] border border-line bg-[#0c0c0b] md:inset-y-3 md:right-3 md:max-h-none md:w-[min(34rem,calc(100vw-1.5rem))] md:rounded-[1.75rem]">
            {/* bar */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-line px-5 py-3">
              <span className="mx-auto absolute left-1/2 top-2 h-1 w-10 -translate-x-1/2 rounded-full bg-white/20 md:hidden" aria-hidden />
              <p className="pt-2 text-sm text-paper/50 md:pt-0">{(index ?? 0) + 1} of {total}</p>
              <div className="flex items-center gap-2 pt-2 md:pt-0">
                {total > 1 && (<>
                  <button onClick={() => onIndex((index! - 1 + total) % total)} aria-label="Previous project" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-lime hover:text-lime"><ArrowLeft size={17} /></button>
                  <button onClick={() => onIndex((index! + 1) % total)} aria-label="Next project" className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-lime hover:text-lime"><ArrowRight size={17} /></button>
                </>)}
                <button ref={closeBtn} onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-paper text-black transition-colors hover:bg-lime"><X size={18} /></button>
              </div>
            </div>

            {/* the only scrolling region */}
            <div ref={scroller} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={p.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3, ease }} className="p-5 pb-8 md:p-7 md:pb-10">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-white/[.03]">
                    <SafeImage src={p.thumbnail} alt={`${p.name} screenshot`} sizes="(min-width:768px) 520px, 100vw" />
                  </div>

                  <div className="mt-7 flex items-center gap-3 text-sm">
                    <span className={p.status === "Live" ? "flex items-center gap-2 text-lime" : "flex items-center gap-2 text-paper/70"}>
                      <span className={`h-2 w-2 rounded-full ${p.status === "Live" ? "bg-lime" : "bg-paper/40"}`} />{p.status === "Live" ? "Live" : "In development"}
                    </span>
                    <span className="text-paper/30">/</span><span className="text-paper/55">{p.type}</span>
                  </div>

                  <h3 className="mt-3 font-serif text-4xl leading-[1.05] md:text-5xl">{p.name}</h3>
                  <p className="mt-3 text-lg text-paper/75">{p.tagline}</p>
                  <p className="mt-5 leading-relaxed text-paper/60">{p.description}</p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3.5 text-[15px] font-semibold text-black transition-colors hover:bg-white">{p.liveLabel || "Visit site"}<ArrowUpRight size={17} /></a>}
                    {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-[15px] transition-colors hover:border-lime hover:text-lime"><Github size={17} />Source</a>}
                  </div>

                  <dl className="mt-9 grid grid-cols-2 border-y border-line text-[15px]">
                    <div className="border-r border-line py-4 pr-4"><dt className="text-sm text-paper/45">My role</dt><dd className="mt-1">{p.role}</dd></div>
                    <div className="py-4 pl-5"><dt className="text-sm text-paper/45">Category</dt><dd className="mt-1">{p.category}</dd></div>
                  </dl>

                  {p.highlights.length > 0 && (
                    <section className="mt-9">
                      <h4 className="text-sm text-paper/45">What it does</h4>
                      <ul className="mt-4 space-y-3">
                        {p.highlights.map((h) => (<li key={h} className="flex items-start gap-3 text-[15px] text-paper/80"><Check size={17} className="mt-0.5 shrink-0 text-lime" />{h}</li>))}
                      </ul>
                    </section>
                  )}

                  <section className="mt-9">
                    <h4 className="text-sm text-paper/45">Built with</h4>
                    <ul className="mt-4 flex flex-wrap gap-2">{p.technologies.map((t) => <li key={t} className="rounded-full border border-white/12 px-3.5 py-1.5 text-sm text-paper/75">{t}</li>)}</ul>
                  </section>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

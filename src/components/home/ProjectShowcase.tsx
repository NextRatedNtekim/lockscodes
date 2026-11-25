"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useVelocity } from "motion/react";
import { Pause, Play } from "lucide-react";
import { siteConfig, type Project } from "@/content/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { MaskLines, Rise } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

const BASE_SPEED = 42; // px per second

function Card({ p, hidden }: { p: Project; hidden?: boolean }) {
  const href = p.liveUrl || "/projects";
  const external = href.startsWith("http");
  const body = (
    <>
      <div className="relative aspect-[5/4] w-[74vw] overflow-hidden rounded-2xl border border-line bg-white/[.03] sm:w-[380px] md:w-[440px]">
        <SafeImage src={p.thumbnail} alt={hidden ? "" : `${p.name} screenshot`} sizes="(min-width:768px) 440px, 74vw" className="group-hover:scale-[1.04]" />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div>
          <h3 className="font-serif text-2xl leading-tight">{p.name}</h3>
          <p className="text-sm text-paper/50">{p.category}</p>
        </div>
        {p.status === "In Development" && <span className="rounded-full border border-lime/40 px-3 py-1 text-xs text-lime">In development</span>}
      </div>
    </>
  );
  const common = { className: "group block shrink-0 select-none", draggable: false, tabIndex: hidden ? -1 : 0, "aria-hidden": hidden || undefined } as const;
  return external
    ? <a href={href} target="_blank" rel="noreferrer" {...common}>{body}</a>
    : <Link href={href} {...common}>{body}</Link>;
}

export function ProjectShowcase() {
  const { featuredProjects } = siteConfig.home;
  const items = [...siteConfig.projects.items].sort((a, b) => Number(b.featured) - Number(a.featured));
  const reduce = useReducedMotion();

  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  const x = useMotionValue(0);
  const ring = useMotionValue(0);
  const view = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const m = useRef({ pitch: 0, loop: 0, width: 0 });
  const speed = useRef(0);
  const hovering = useRef(false);
  const drag = useRef({ on: false, last: 0, moved: 0 });

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { stiffness: 90, damping: 28 });

  useEffect(() => { if (reduce) setPaused(true); }, [reduce]);

  useEffect(() => {
    const measure = () => {
      const t = track.current, v = view.current;
      if (!t || !v || t.children.length < 2) return;
      const a = t.children[0] as HTMLElement, b = t.children[1] as HTMLElement;
      const pitch = b.offsetLeft - a.offsetLeft;
      m.current = { pitch, loop: pitch * items.length, width: v.clientWidth };
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (view.current) ro.observe(view.current);
    return () => ro.disconnect();
  }, [items.length]);

  useAnimationFrame((_, delta) => {
    const { loop, pitch, width } = m.current;
    if (!loop) return;
    const dt = Math.min(delta, 64) / 1000;
    const stopped = paused || hovering.current || drag.current.on;
    const target = stopped ? 0 : BASE_SPEED + Math.min(Math.abs(velocity.get()) * 0.12, 420);
    speed.current += (target - speed.current) * (1 - Math.pow(0.02, dt));
    let v = x.get() - speed.current * dt;
    v = -((((-v) % loop) + loop) % loop); // keep in (-loop, 0]
    x.set(v);
    const idx = Math.floor((width / 2 - v) / pitch) % items.length;
    setActive((prev) => (prev === idx ? prev : idx));
    ring.set((-v % loop) / loop);
  });

  return (
    <section className="relative py-28 md:py-40" aria-label="Selected projects">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-end md:justify-between">
        <div>
          <MaskLines lines={[featuredProjects.title]} className="h-section" />
          <Rise delay={0.2} className="mt-5"><p className="prose-lg max-w-[44ch]">{featuredProjects.description}</p></Rise>
        </div>
        <button onClick={() => setPaused((p) => !p)} className="flex w-fit items-center gap-2 self-start rounded-full border border-white/20 px-5 py-3 text-sm transition-colors hover:border-lime hover:text-lime md:self-auto" aria-pressed={paused}>
          {paused ? <Play size={15} /> : <Pause size={15} />}{paused ? "Play" : "Pause"}
        </button>
      </div>

      <div
        ref={view}
        className="relative mt-14 cursor-grab overflow-hidden active:cursor-grabbing"
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
        onPointerDown={(e) => { drag.current = { on: true, last: e.clientX, moved: 0 }; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { const d = drag.current; if (!d.on) return; const dx = e.clientX - d.last; d.last = e.clientX; d.moved += Math.abs(dx); x.set(x.get() + dx); }}
        onPointerUp={() => { drag.current.on = false; }}
        onPointerCancel={() => { drag.current.on = false; }}
        onClickCapture={(e) => { if (drag.current.moved > 6) { e.preventDefault(); e.stopPropagation(); drag.current.moved = 0; } }}
      >
        <motion.div ref={track} style={{ x }} className="flex w-max gap-6 will-change-transform md:gap-8">
          {[0, 1, 2].flatMap((set) => items.map((p) => <Card key={`${set}-${p.id}`} p={p} hidden={set > 0} />))}
        </motion.div>
        {(["left", "right"] as const).map((side) => (
          <div key={side} aria-hidden className={`pointer-events-none absolute inset-y-0 w-20 backdrop-blur-md md:w-44 ${side === "left" ? "left-0" : "right-0"}`}
            style={{ maskImage: `linear-gradient(to ${side === "left" ? "right" : "left"}, #000 15%, transparent)`, WebkitMaskImage: `linear-gradient(to ${side === "left" ? "right" : "left"}, #000 15%, transparent)` }} />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent md:w-32" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent md:w-32" />
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-6xl items-center justify-between px-6">
        <ButtonLink href={featuredProjects.cta.href} variant="ghost">{featuredProjects.cta.label}</ButtonLink>
        <div className="relative grid h-16 w-16 place-items-center" aria-label={`Project ${active + 1} of ${items.length}`}>
          <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90">
            <circle cx="32" cy="32" r="29" fill="none" stroke="rgb(242 240 233 / 0.14)" strokeWidth="2" />
            <motion.circle cx="32" cy="32" r="29" fill="none" stroke="#d4ff4f" strokeWidth="2" strokeLinecap="round" style={{ pathLength: ring }} />
          </svg>
          <span className="font-serif text-xl tabular-nums">{String(active + 1).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}

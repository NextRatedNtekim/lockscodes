"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";
import { SafeImage } from "@/components/ui/SafeImage";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ease } from "@/lib/cn";

type Screen = (typeof siteConfig.home.featuredProjects.screens)[number];
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** One phone. Its tilt, height, scale and blur all derive from how far it is from the centre. */
function Phone({ i, s, x, vw, w, pitch, enter }: { i: number; s: Screen; x: MotionValue<number>; vw: MotionValue<number>; w: MotionValue<number>; pitch: MotionValue<number>; enter: MotionValue<number> }) {
  // distance from viewport centre, measured in phone pitches (0 = centred)
  const dist = useTransform([x, vw, w, pitch], ([xv, vwv, wv, pv]: number[]) => (xv + i * pv + wv / 2 - vwv / 2) / pv);
  const rotateY = useTransform(dist, (d) => clamp(d, -2.4, 2.4) * -13);
  const scale = useTransform(dist, (d) => 1 - Math.min(Math.abs(d), 3) * 0.055);
  const lift = useTransform([dist, enter], ([d, e]: number[]) => Math.pow(Math.min(Math.abs(d), 3), 1.35) * 30 + (i % 2 ? 22 : 0) + (1 - e) * (260 + i * 24));
  const blur = useTransform(dist, (d) => `blur(${Math.max(0, Math.abs(d) - 1.7) * 4}px)`);
  const dim = useTransform(dist, (d) => 1 - Math.min(Math.abs(d), 3) * 0.14);
  const gap = useTransform(w, (v) => v * 0.16);

  return (
    <motion.a
      href={s.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${s.title}, ${s.subtitle}`}
      style={{ width: w, rotateY, scale, y: lift, filter: blur, opacity: dim, marginRight: gap }}
      className="block shrink-0 [transform-style:preserve-3d]"
    >
      <div className="relative rounded-[2.6rem] bg-[#0a0a0a] p-[7px] shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)] ring-1 ring-white/15">
        <div className="relative overflow-hidden rounded-[2.1rem] bg-black" style={{ aspectRatio: "828 / 1736" }}>
          <SafeImage src={s.src} alt="" sizes="(min-width:768px) 260px, 60vw" priority={i < 3} />
          <span aria-hidden className="absolute left-1/2 top-[1.1%] h-[2.1%] w-[27%] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </div>
    </motion.a>
  );
}

export function PhoneShowcase() {
  const { title, description, cta, screens } = siteConfig.home.featuredProjects;
  const n = screens.length;
  const outer = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [active, setActive] = useState(0);
  const vw = useMotionValue(1200), w = useMotionValue(250), pitch = useMotionValue(290);
  const a0 = useMotionValue(0.3), a1 = useMotionValue(0.7); // where the first / last phone rests, as a share of the width

  // page scroll progress through the pinned section, and a separate 0..1 for the entrance
  const { scrollYProgress } = useScroll({ target: outer, offset: ["start start", "end end"] });
  const { scrollYProgress: arrive } = useScroll({ target: outer, offset: ["start end", "start start"] });
  const prog = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  const enter = useSpring(useTransform(arrive, [0.1, 1], [0, 1], { clamp: true }), { stiffness: 90, damping: 22 });
  const t = useTransform(prog, (v) => clamp((v - 0.05) / 0.9, 0, 1)); // short rest at both ends
  const x = useTransform([t, vw, w, pitch, a0, a1], ([tv, vwv, wv, pv, s0, s1]: number[]) => vwv * s0 - wv / 2 - tv * ((n - 1) * pv - vwv * (s1 - s0)));

  useMotionValueEvent(t, "change", (v) => setActive(clamp(Math.round(v * (n - 1)), 0, n - 1)));

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const measure = () => {
      const width = window.innerWidth, height = window.innerHeight;
      const phone = width < 640 ? clamp(Math.min(width * 0.6, height * 0.29), 170, 260) : clamp(height * 0.34, 220, 330);
      const pt = phone * 1.16;
      const mobile = width < 640;
      const s0 = mobile ? 0.5 : 0.3, s1 = mobile ? 0.5 : 0.7;
      w.set(phone); vw.set(width); pitch.set(pt); a0.set(s0); a1.set(s1);
      setTravel(Math.max(320, ((n - 1) * pt - width * (s1 - s0)) * 0.95));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [n, vw, w, pitch, a0, a1]);

  const cur = screens[active];
  return (
    <section aria-label={title} ref={outer} style={{ height: travel ? `calc(100svh + ${travel}px)` : "420svh" }} className="relative">
      <div className="sticky top-0 h-[100svh] overflow-hidden [perspective:1500px]">
        {/* header */}
        <div className="relative z-20 mx-auto grid w-full max-w-6xl gap-6 px-6 pt-24 md:grid-cols-[1fr_auto] md:pt-28">
          <div>
            <h2 className="h-section text-[clamp(2.2rem,5vw,4.2rem)]">{title}</h2>
            <p className="prose-lg mt-3 max-w-[40ch] text-[15px] md:text-[17px]">{description}</p>
            <Link href={cta.href} className="mt-4 inline-flex items-center gap-1.5 text-[15px] underline decoration-paper/30 underline-offset-[6px] hover:decoration-lime md:hidden">{cta.label}<ArrowUpRight size={15} /></Link>
          </div>
          <div className="flex items-center gap-5 md:justify-end">
            <div className="relative grid h-16 w-16 shrink-0 place-items-center" aria-label={`Screen ${active + 1} of ${n}`}>
              <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
                <circle cx="32" cy="32" r="29" fill="none" stroke="rgb(242 240 233 / 0.14)" strokeWidth="2" />
                <motion.circle cx="32" cy="32" r="29" fill="none" stroke="#d4ff4f" strokeWidth="2" strokeLinecap="round" style={{ pathLength: t }} />
              </svg>
              <span className="font-serif text-xl tabular-nums">{String(active + 1).padStart(2, "0")}</span>
            </div>
            <div className="min-h-[3.2rem] min-w-[11rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.a key={active} href={cur.href} target="_blank" rel="noreferrer" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3, ease }} className="group block">
                  <p className="font-serif text-2xl leading-tight">{cur.title}</p>
                  <p className="flex items-center gap-1 text-sm text-paper/55 group-hover:text-lime">{cur.subtitle}<ArrowUpRight size={14} /></p>
                </motion.a>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* phones: anchored to the bottom, cropped by the edge like the reference */}
        <motion.div style={{ x }} className="absolute bottom-[-6%] left-0 flex items-end will-change-transform sm:bottom-[-12%]">
          {screens.map((s, i) => <Phone key={s.src} i={i} s={s} x={x} vw={vw} w={w} pitch={pitch} enter={enter} />)}
        </motion.div>

        {/* blurred, fading edges */}
        {(["left", "right"] as const).map((side) => (
          <div key={side} aria-hidden className={`pointer-events-none absolute inset-y-0 z-10 w-16 backdrop-blur-md md:w-56 ${side === "left" ? "left-0" : "right-0"}`}
            style={{ maskImage: `linear-gradient(to ${side === "left" ? "right" : "left"}, #000 10%, transparent)`, WebkitMaskImage: `linear-gradient(to ${side === "left" ? "right" : "left"}, #000 10%, transparent)` }} />
        ))}
        <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-ink to-transparent md:w-40" />
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-ink to-transparent md:w-40" />

        <div className="absolute bottom-6 right-6 z-20 hidden md:block"><ButtonLink href={cta.href} variant="light">{cta.label}</ButtonLink></div>
      </div>
    </section>
  );
}

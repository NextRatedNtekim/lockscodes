"use client";
import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { Camera, User } from "lucide-react";
import { SafeImage } from "@/components/ui/SafeImage";
import { ease } from "@/lib/cn";

/**
 * Portrait card with the "tilt card" pattern from motion.dev/examples:
 * it leans toward the pointer in 3D and a glare follows the cursor.
 * With no pointer (touch, idle) it sways gently on its own.
 * Pass `src` to show a real photo; leave it empty for the placeholder.
 */
export function TiltPortrait({ src, alt, name, role }: { src?: string; alt: string; name: string; role: string }) {
  const reduce = useReducedMotion();
  const active = useRef(false);
  const px = useMotionValue(0.5), py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 170, damping: 18 }), sy = useSpring(py, { stiffness: 170, damping: 18 });
  const rotateY = useTransform(sx, [0, 1], [-15, 15]);
  const rotateX = useTransform(sy, [0, 1], [13, -13]);
  const glare = useTransform([sx, sy], ([x, y]: number[]) => `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgb(255 255 255 / 0.2), transparent 52%)`);
  const shiftX = useTransform(sx, [0, 1], [10, -10]);
  const shiftY = useTransform(sy, [0, 1], [10, -10]);

  useAnimationFrame((t) => {
    if (active.current || reduce) return;
    px.set(0.5 + Math.sin(t / 1900) * 0.2);
    py.set(0.5 + Math.cos(t / 2400) * 0.14);
  });

  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    active.current = true;
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const leave = () => { active.current = false; };

  return (
    <motion.div initial={{ opacity: 0, y: 40, rotate: -3 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "-8%" }} transition={{ duration: 1.1, ease }} className="w-full max-w-[min(22rem,80vw)] [perspective:1100px]">
      <motion.div onPointerMove={move} onPointerLeave={leave} onPointerCancel={leave} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative aspect-[4/5] touch-pan-y rounded-[2rem] border border-white/15 bg-gradient-to-b from-[#1b1d14] to-[#0d0d0b] shadow-[0_50px_100px_-40px_rgba(212,255,79,0.25)]">
        {/* photo or placeholder */}
        <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
          {src ? (
            <SafeImage src={src} alt={alt} sizes="(min-width:768px) 352px, 80vw" priority />
          ) : (
            <motion.div style={{ x: shiftX, y: shiftY }} className="absolute -inset-4 grid place-items-center">
              <div aria-hidden className="absolute inset-8 rounded-[1.5rem] border border-dashed border-white/20" />
              <User strokeWidth={1} className="h-[46%] w-[46%] text-paper/[0.14]" />
              <p className="absolute bottom-[19%] flex items-center gap-2 text-sm text-paper/45"><Camera size={15} />Your photo goes here</p>
            </motion.div>
          )}
          <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0 mix-blend-overlay" />
        </div>

        {/* floating layers for depth */}
        <div style={{ transform: "translateZ(70px)" }} className="absolute -left-3 bottom-8 rounded-2xl border border-white/15 bg-ink/85 px-5 py-3.5 backdrop-blur-md">
          <p className="font-serif text-2xl leading-none">{name}</p>
          <p className="mt-1.5 text-sm text-paper/55">{role}</p>
        </div>
        <div style={{ transform: "translateZ(110px)" }} aria-hidden className="absolute -right-3 top-8 grid h-14 w-14 place-items-center rounded-full bg-lime text-black shadow-lg">
          <span className="font-serif text-2xl leading-none">L</span>
        </div>
      </motion.div>
    </motion.div>
  );
}

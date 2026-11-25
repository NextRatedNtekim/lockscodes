"use client";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown } from "lucide-react";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OrbSkeleton } from "./OrbSkeleton";
import { ease } from "@/lib/cn";
import Link from "next/link";

const ParticleOrb = dynamic(() => import("./ParticleOrb"), { ssr: false, loading: () => <OrbSkeleton /> });

export function Hero() {
  const { hero } = siteConfig.home;
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      <ParticleOrb progress={scrollYProgress} />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink via-ink/70 to-transparent" />

      <motion.div style={{ y, opacity: fade }} className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-end px-6 pb-10 pt-32 md:pb-14">
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease, delay: 0.5 }} className="mb-5 text-base text-paper/70 md:text-lg">
          {hero.name}, <span className="text-paper/50">{hero.title}</span>
        </motion.p>

        <h1 aria-label={hero.headline.join(" ")} className="display text-[clamp(3.6rem,13.5vw,13rem)]">
          {hero.headline.map((line, i) => (
            <span key={line} aria-hidden className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
              <motion.span className="block" initial={{ y: "112%" }} animate={{ y: 0 }} transition={{ duration: 1.3, ease, delay: 0.25 + i * 0.14 }}>
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: 0.95 }} className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="prose-lg max-w-[46ch]">{hero.description}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={hero.primaryCTA.href}>{hero.primaryCTA.label}</ButtonLink>
              <Link href={hero.secondaryCTA.href} className="text-[15px] font-medium text-paper underline decoration-paper/30 underline-offset-[6px] transition-colors hover:decoration-lime">
                {hero.secondaryCTA.label}
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-paper/55">
            <span className="flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-lime" />{siteConfig.brand.availability}</span>
            <span className="hidden items-center gap-2 md:flex">Scroll <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}><ArrowDown size={15} /></motion.span></span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

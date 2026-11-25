"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/content/site";
import { cn, ease } from "@/lib/cn";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const links = siteConfig.navigation;

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <motion.div aria-hidden style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-lime" />
      <motion.header initial={{ y: -48, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.9, ease, delay: 0.1 }} className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <nav aria-label="Primary" className={cn("flex w-full max-w-3xl items-center justify-between rounded-full border py-2 pl-6 pr-2 transition-colors duration-500", solid || open ? "border-white/10 bg-ink/70 backdrop-blur-xl" : "border-transparent bg-transparent")}>
          <Link href="/" className="font-serif text-2xl leading-none">{siteConfig.brand.name}<span className="text-lime">.</span></Link>
          <ul className="hidden items-center gap-1 md:flex">
            {links.filter((l) => l.href !== "/").map((l) => {
              const active = pathname.startsWith(l.href);
              return (
                <li key={l.href} className="relative">
                  <Link href={l.href} className={cn("block px-4 py-2 text-sm transition-colors", active ? "text-paper" : "text-paper/60 hover:text-paper")}>{l.label}</Link>
                  {active && <motion.span layoutId="nav-dot" className="absolute inset-x-4 -bottom-0.5 h-px bg-lime" />}
                </li>
              );
            })}
            <li><Link href="/contact" className="ml-2 block rounded-full bg-paper px-5 py-2.5 text-sm font-semibold text-black transition-colors hover:bg-lime">Let&apos;s talk</Link></li>
          </ul>
          <button className="grid h-11 w-11 place-items-center rounded-full bg-white/10 md:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }} animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }} exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }} transition={{ duration: 0.7, ease }} className="fixed inset-0 z-40 flex flex-col justify-center bg-ink px-8 md:hidden">
            <ul className="space-y-2">
              {links.map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.div initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.06 }}>
                    <Link href={l.href} className={cn("block font-serif text-6xl leading-[1.1]", pathname === l.href ? "text-lime" : "text-paper")}>{l.label}</Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <p className="mt-12 text-paper/50">{siteConfig.brand.email}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

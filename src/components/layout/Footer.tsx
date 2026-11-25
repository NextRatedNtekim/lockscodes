import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site";

export function Footer() {
  const { footer, navigation, contact, brand } = siteConfig;
  const socials = contact.socialLinks.filter((s) => s.url);
  return (
    <footer className="mt-12 overflow-hidden border-t border-line">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 pt-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-serif text-3xl">{footer.tagline}</p>
          <p className="mt-4 max-w-[38ch] text-[15px] leading-relaxed text-paper/55">{footer.description}</p>
          <a href={`mailto:${brand.email}`} className="mt-6 inline-block text-[15px] underline decoration-paper/30 underline-offset-[6px] hover:decoration-lime">{brand.email}</a>
        </div>
        <nav aria-label="Footer">
          <p className="mb-4 text-sm text-paper/40">Pages</p>
          <ul className="space-y-3 text-[15px]">{navigation.map((n) => <li key={n.href}><Link href={n.href} className="text-paper/75 hover:text-lime">{n.label}</Link></li>)}<li><Link href="/#faq" className="text-paper/75 hover:text-lime">FAQ</Link></li></ul>
        </nav>
        <div>
          <p className="mb-4 text-sm text-paper/40">Elsewhere</p>
          <ul className="space-y-3 text-[15px]">
            {socials.map((s) => <li key={s.platform}><a href={s.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-paper/75 hover:text-lime">{s.platform}<ArrowUpRight size={14} /></a></li>)}
          </ul>
        </div>
      </div>
      <p aria-hidden className="select-none px-4 pt-14 text-center font-serif text-[clamp(4rem,20.5vw,21rem)] leading-[0.8] tracking-tight text-paper/[0.07]">{brand.name}</p>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 pb-8 pt-4 text-sm text-paper/40 md:flex-row md:justify-between">
        <p>&copy; {new Date().getFullYear()} {brand.name}. {footer.founder}.</p>
        <p>{contact.contactInformation.location}, working remotely worldwide</p>
      </div>
    </footer>
  );
}

import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function FinalCTA({ title, description, label, href }: { title?: string; description?: string; label?: string; href?: string }) {
  const f = siteConfig.home.finalCTA;
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-28 md:py-44">
      <MaskLines lines={(title ?? f.title).split("|")} className="display text-[clamp(2.8rem,8vw,7.5rem)] max-w-[14ch]" />
      <Rise delay={0.25} className="mt-8"><p className="prose-lg">{description ?? f.description}</p></Rise>
      <Rise delay={0.35} className="mt-10"><ButtonLink href={href ?? f.button.href}>{label ?? f.button.label}</ButtonLink></Rise>
    </section>
  );
}

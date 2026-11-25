import { siteConfig } from "@/content/site";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function LocksCodesBlock() {
  const l = siteConfig.about.lockscodes;
  return (
    <section className="border-y border-line bg-white/[.02] py-24 md:py-36">
      <div className="mx-auto w-full max-w-6xl px-6">
        <MaskLines lines={[l.title]} className="h-section" />
        <Rise delay={0.2} className="mt-6"><p className="prose-lg">{l.description}</p></Rise>
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Rise><h3 className="text-sm text-paper/45">Mission</h3><p className="mt-3 font-serif text-2xl leading-snug md:text-3xl">{l.mission}</p></Rise>
          <Rise delay={0.1}><h3 className="text-sm text-paper/45">Vision</h3><p className="mt-3 font-serif text-2xl leading-snug md:text-3xl">{l.vision}</p></Rise>
        </div>
        <Rise className="mt-16">
          <h3 className="text-sm text-paper/45">What we do</h3>
          <ul className="mt-5 flex flex-wrap gap-2">
            {l.services.map((s) => <li key={s} className="rounded-full border border-white/15 px-4 py-2 text-sm text-paper/80">{s}</li>)}
          </ul>
        </Rise>
        <Rise className="mt-14"><p className="max-w-[60ch] text-paper/55">{l.future}</p></Rise>
      </div>
    </section>
  );
}

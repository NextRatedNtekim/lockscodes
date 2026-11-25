import { siteConfig } from "@/content/site";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function Identity() {
  const i = siteConfig.about.identity;
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-36">
      <MaskLines lines={[i.title]} className="h-section mb-16" />
      <div className="grid md:grid-cols-2">
        {i.roles.map((r, idx) => (
          <Rise key={r.title} delay={(idx % 2) * 0.1} className="border-t border-line py-9 md:pr-12">
            <h3 className="font-serif text-3xl md:text-4xl">{r.title}</h3>
            <p className="mt-3 max-w-[40ch] text-paper/62">{r.description}</p>
          </Rise>
        ))}
      </div>
    </section>
  );
}

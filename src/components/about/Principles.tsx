import { siteConfig } from "@/content/site";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function Principles() {
  const p = siteConfig.about.philosophy;
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.9fr_1.3fr] md:gap-20 md:py-36">
      <div className="md:sticky md:top-32 md:self-start">
        <MaskLines lines={[p.title]} className="h-section" />
        <Rise delay={0.2} className="mt-6"><p className="prose-lg max-w-[34ch]">{p.description}</p></Rise>
      </div>
      <ul>
        {p.principles.map((x) => (
          <li key={x.title}>
            <Rise className="border-t border-line py-8">
              <h3 className="font-serif text-2xl md:text-3xl">{x.title}</h3>
              <p className="mt-2 max-w-[44ch] text-paper/62">{x.description}</p>
            </Rise>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { siteConfig } from "@/content/site";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function Story() {
  const s = siteConfig.about.story;
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-24 md:grid-cols-[0.8fr_1.4fr] md:gap-20 md:py-36">
      <div className="md:sticky md:top-32 md:self-start"><MaskLines lines={[s.title]} className="h-section" /></div>
      <div className="space-y-8">
        {s.paragraphs.map((p, i) => (
          <Rise key={i} delay={0.05}>
            <p className={i === 0 ? "font-serif text-3xl leading-snug md:text-4xl" : "prose-lg"}>{p}</p>
          </Rise>
        ))}
      </div>
    </section>
  );
}

import { siteConfig } from "@/content/site";
import { MaskLines, Rise } from "@/components/ui/Reveal";

export function Education() {
  const { education, certifications } = siteConfig.experience;
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
      <MaskLines lines={["Education"]} className="h-section mb-14" />
      {education.map((e) => (
        <Rise key={e.institution} className="grid gap-4 border-t border-line py-8 md:grid-cols-[1fr_1.4fr]">
          <div><h3 className="font-serif text-3xl">{e.institution}</h3><p className="mt-1 text-paper/55">{[e.qualification, e.field].filter(Boolean).join(", ")}{e.location ? `, ${e.location}` : ""}</p></div>
          {e.description && <p className="prose-lg">{e.description}</p>}
        </Rise>
      ))}
      {certifications.length > 0 && (
        <div className="mt-16">
          <h3 className="mb-6 font-serif text-3xl">Certifications</h3>
          <ul className="space-y-4">{certifications.map((c) => <li key={c.name} className="border-t border-line pt-4">{c.credentialUrl ? <a className="hover:text-lime" href={c.credentialUrl} target="_blank" rel="noreferrer">{c.name}</a> : c.name}<span className="text-paper/50">, {c.institution}{c.date ? `, ${c.date}` : ""}</span></li>)}</ul>
        </div>
      )}
    </section>
  );
}

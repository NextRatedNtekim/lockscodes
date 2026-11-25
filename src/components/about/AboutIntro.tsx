import { siteConfig } from "@/content/site";
import { PageHeader } from "@/components/ui/PageHeader";
import { Rise } from "@/components/ui/Reveal";
import { TiltPortrait } from "./TiltPortrait";

export function AboutIntro() {
  const { headline, introduction, personalDetails } = siteConfig.about;
  const details = [["Based in", personalDetails.location], ["Education", personalDetails.education]].filter(([, v]) => v);
  return (
    <>
      <PageHeader title={headline} lines={["The person behind", "LocksCodes"]} />
      <section className="mx-auto grid w-full max-w-6xl items-start gap-12 px-6 pb-24 md:grid-cols-[1.5fr_1fr] md:pb-36">
        <Rise>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">{introduction.title}</h2>
          <p className="prose-lg mt-6">{introduction.description}</p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2">
            {details.map(([k, v]) => (<div key={k} className="border-t border-line pt-4"><dt className="text-sm text-paper/45">{k}</dt><dd className="mt-1">{v}</dd></div>))}
          </dl>
        </Rise>
        <div className="flex justify-center md:justify-end"><TiltPortrait src={introduction.image} alt={introduction.imageAlt} name={siteConfig.brand.founder} role={siteConfig.brand.title} /></div>
      </section>
    </>
  );
}

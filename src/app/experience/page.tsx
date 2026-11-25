import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Timeline } from "@/components/experience/Timeline";
import { Education } from "@/components/experience/Education";
import { Skills } from "@/components/about/Skills";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Experience",
  path: "/experience",
  description: "Four years of building as a self-taught full-stack developer: founder of LocksCodes, freelance web developer, and a civil engineering education.",
});

export default function Experience() {
  const x = siteConfig.experience;
  return (
    <main>
      <PageHeader title={x.headline} lines={["My path in", "technology"]} description={`${x.description} ${x.introduction}`} />
      {x.resume.url && <div className="mx-auto -mt-6 mb-8 w-full max-w-6xl px-6"><ButtonLink href={x.resume.url} external variant="ghost">{x.resume.label}</ButtonLink></div>}
      <Timeline />
      <Education />
      <Skills title={x.skills.title} categories={x.skills.categories} />
      <FinalCTA title={x.experienceCTA.title} description={x.experienceCTA.description} label={x.experienceCTA.button.label} href={x.experienceCTA.button.href} />
    </main>
  );
}

import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { AboutIntro } from "@/components/about/AboutIntro";
import { Story } from "@/components/about/Story";
import { Identity } from "@/components/about/Identity";
import { Principles } from "@/components/about/Principles";
import { LocksCodesBlock } from "@/components/about/LocksCodesBlock";
import { Skills } from "@/components/about/Skills";
import { Interests } from "@/components/about/Interests";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "About",
  path: "/about",
  description: "Meet Samuel Ntekim, a self-taught full-stack developer and AI engineer with a civil engineering background, and the agency he founded, LocksCodes.",
});

export default function About() {
  const a = siteConfig.about;
  return (
    <main>
      <AboutIntro />
      <Story />
      <Identity />
      <Principles />
      <LocksCodesBlock />
      <Skills title={a.skills.title} categories={a.skills.categories} />
      <Interests />
      <FinalCTA title={a.aboutCTA.title} description={a.aboutCTA.description} label={a.aboutCTA.button.label} href={a.aboutCTA.button.href} />
    </main>
  );
}

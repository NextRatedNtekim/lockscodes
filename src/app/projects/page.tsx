import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata = buildMetadata({
  title: "Projects",
  path: "/projects",
  description: "Websites, web apps and mobile apps built by Samuel Ntekim at LocksCodes: from client sites to a JUPEB study app and a gamified task manager.",
});

export default function Projects() {
  const p = siteConfig.projects;
  return (
    <main>
      <PageHeader title={p.headline} lines={["Things", "I've built"]} description={p.description} />
      <ProjectsExplorer />
      <FinalCTA title={p.projectCTA.title} description={p.projectCTA.description} label={p.projectCTA.button.label} href={p.projectCTA.button.href} />
    </main>
  );
}

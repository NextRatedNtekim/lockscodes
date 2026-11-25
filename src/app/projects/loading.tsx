import { Skeleton } from "@/components/ui/Skeleton";
import { ProjectsGridSkeleton } from "@/components/projects/ProjectCard";

export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading projects" className="mx-auto w-full max-w-6xl px-6 pt-40">
      <Skeleton className="h-16 w-2/3 max-w-lg md:h-28" />
      <div className="mt-14 mb-14 flex gap-2">{["w-12", "w-36", "w-40", "w-32"].map((w) => <Skeleton key={w} className={`h-10 rounded-full ${w}`} />)}</div>
      <ProjectsGridSkeleton />
    </main>
  );
}

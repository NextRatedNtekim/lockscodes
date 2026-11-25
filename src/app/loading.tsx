import { Skeleton } from "@/components/ui/Skeleton";

/** Shown while a route segment is streaming in. */
export default function Loading() {
  return (
    <main aria-busy="true" aria-label="Loading page" className="mx-auto w-full max-w-6xl px-6 pt-40">
      <Skeleton className="h-16 w-3/4 max-w-xl md:h-28" />
      <Skeleton className="mt-8 h-5 w-full max-w-md" />
      <Skeleton className="mt-3 h-5 w-2/3 max-w-sm" />
      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <Skeleton className="aspect-[5/4] rounded-2xl" />
        <Skeleton className="aspect-[5/4] rounded-2xl" />
      </div>
    </main>
  );
}

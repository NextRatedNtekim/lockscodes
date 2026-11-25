/** Shimmering ring shown while the WebGL orb's code and geometry load. */
export function OrbSkeleton() {
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-[34%] h-[min(78vw,52vh)] w-[min(78vw,52vh)] -translate-x-1/2 -translate-y-1/2 md:left-[68%] md:top-1/2 md:h-[min(46vw,80vh)] md:w-[min(46vw,80vh)]">
      <div
        className="skeleton absolute inset-0 rounded-full"
        style={{ WebkitMaskImage: "radial-gradient(circle, transparent 66%, #000 67%, #000 68.5%, transparent 70%)", maskImage: "radial-gradient(circle, transparent 66%, #000 67%, #000 68.5%, transparent 70%)" }}
      />
      <div className="skeleton absolute left-[30%] top-[34%] h-[38%] w-[40%] rounded-full opacity-60 blur-xl" />
    </div>
  );
}

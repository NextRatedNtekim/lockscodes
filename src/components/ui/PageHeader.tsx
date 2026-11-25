import { MaskLines } from "./Reveal";
import { Rise } from "./Reveal";

/** Shared top-of-page heading for About / Projects / Experience / Contact. */
export function PageHeader({ title, lines, description }: { title: string; lines?: string[]; description?: string }) {
  return (
    <header className="mx-auto w-full max-w-6xl px-6 pb-16 pt-36 md:pt-44">
      <MaskLines as="h1" lines={lines ?? [title]} className="display text-[clamp(3.2rem,9vw,8rem)]" />
      {description && <Rise delay={0.35} className="mt-8"><p className="prose-lg">{description}</p></Rise>}
    </header>
  );
}

import { siteConfig } from "@/content/site";
import { Rise } from "@/components/ui/Reveal";

export function Interests() {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 pb-12 pt-8">
      <Rise>
        <h2 className="text-sm text-paper/45">Outside the editor, I think about</h2>
        <p className="mt-4 max-w-[40ch] font-serif text-3xl leading-snug md:text-4xl">{siteConfig.about.interests.join(", ")}.</p>
      </Rise>
    </section>
  );
}

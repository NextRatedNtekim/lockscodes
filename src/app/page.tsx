import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Capabilities } from "@/components/home/Capabilities";
import { PhoneShowcase } from "@/components/home/PhoneShowcase";
import { Founder } from "@/components/home/Founder";
import { CurrentFocus } from "@/components/home/CurrentFocus";
import { Faq } from "@/components/home/Faq";
import { FinalCTA } from "@/components/home/FinalCTA";

import { siteConfig } from "@/content/site";

export const metadata = buildMetadata({ path: "/" });

export default function Home() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: siteConfig.home.faq.items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }) }} />
      <Hero />
      <Introduction />
      <PhoneShowcase />
      <Capabilities />
      <Founder />
      <CurrentFocus />
      <Faq />
      <FinalCTA />
    </main>
  );
}

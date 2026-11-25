import { siteConfig } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactDetails } from "@/components/contact/ContactDetails";

export const metadata = buildMetadata({
  title: "Contact",
  path: "/contact",
  description: "Send Samuel Ntekim a message or a project brief for a website, web app, mobile app or AI feature. Open to remote full-stack roles.",
});

export default function Contact() {
  const c = siteConfig.contact;
  return (
    <main>
      <PageHeader title={c.headline} lines={["Let's build", "something together"]} description={c.description} />
      <section className="mx-auto grid w-full max-w-6xl gap-16 px-6 pb-24 md:grid-cols-[1.5fr_1fr] md:pb-36">
        <ContactForm />
        <ContactDetails />
      </section>
    </main>
  );
}

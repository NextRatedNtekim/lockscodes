import type { Metadata } from "next";
import { siteConfig } from "@/content/site";

const { brand, seo } = siteConfig;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || `https://${brand.domain}`).replace(/\/$/, "");
export const SITE_NAME = brand.name;
export const routes = siteConfig.navigation.map((n) => n.href);

const socials = siteConfig.contact.socialLinks.filter((s) => s.url).map((s) => s.url);

/** Per-page metadata. Pass `path` so the canonical + Open Graph URL are correct. */
export function buildMetadata({
  title,
  description = seo.description,
  path = "/",
}: {
  title?: string;
  description?: string;
  path?: string;
}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : seo.title;
  return {
    title: title ?? seo.title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: SITE_URL + path, siteName: SITE_NAME, title: fullTitle, description, locale: "en_US" },
    twitter: { card: "summary_large_image", title: fullTitle, description, creator: seo.twitterHandle },
  };
}

/** Site-wide metadata, used once in the root layout. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: seo.title, template: `%s | ${SITE_NAME}` },
  description: seo.description,
  applicationName: SITE_NAME,
  keywords: seo.keywords,
  authors: [{ name: seo.author }],
  creator: seo.author,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: SITE_URL, siteName: SITE_NAME, title: seo.title, description: seo.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description, creator: seo.twitterHandle },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  ...(seo.googleSearchConsoleVerification ? { verification: { google: seo.googleSearchConsoleVerification } } : {}),
};

/** Organization + Person + WebSite structured data. */
export const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${SITE_URL}/#org`, name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon-512.png`, description: brand.description, founder: { "@id": `${SITE_URL}/#founder` }, sameAs: socials },
    { "@type": "Person", "@id": `${SITE_URL}/#founder`, name: brand.founder, jobTitle: "Founder and full-stack developer", worksFor: { "@id": `${SITE_URL}/#org` }, url: SITE_URL, sameAs: socials },
    { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: SITE_NAME, publisher: { "@id": `${SITE_URL}/#org` } },
  ],
};

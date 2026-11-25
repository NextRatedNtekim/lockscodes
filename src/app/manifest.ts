import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return { name: siteConfig.brand.name, short_name: siteConfig.brand.name, description: siteConfig.brand.description, start_url: "/", display: "standalone", background_color: "#070707", theme_color: "#070707", icons: [{ src: "/icon-512.png", sizes: "any", type: "image/png" }] };
}

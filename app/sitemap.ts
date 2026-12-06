import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/services", "/projects", "/about", "/contact", ...services.map((s) => `/services/${s.slug}`)];
  return pages.map((p) => ({
    url: `${site.url}${p}`,
    lastModified: new Date(),
    priority: p === "" ? 1 : p.startsWith("/services/") ? 0.7 : 0.8,
  }));
}

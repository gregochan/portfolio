import type { MetadataRoute } from "next";
import { projects, site } from "@/config/portfolio";
import { caseStudies } from "@/config/case-studies";

/** /sitemap.xml: every public page, so search engines and AI crawlers find the project pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (path: string, priority: number, changeFrequency: "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1),
    page("/work", 0.9),
    ...projects.filter((p) => caseStudies[p.slug]).map((p) => page(`/work/${p.slug}`, 0.8, "yearly")),
    page("/services", 0.8),
    page("/ai", 0.8),
    page("/ai-zh", 0.7),
    page("/about", 0.7),
    page("/contact", 0.6),
  ];
}

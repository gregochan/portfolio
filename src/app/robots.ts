import type { MetadataRoute } from "next";
import { site } from "@/config/portfolio";

/** /robots.txt: everything is public except the admin page and the API. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

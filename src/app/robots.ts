import type { MetadataRoute } from "next";
import { site } from "@/config/portfolio";

/**
 * /robots.txt: everything is public except the admin page, the API and the résumé.
 * The résumé is kept for sharing by link only. Google and Bing may fetch it so they can
 * read its noindex tag and drop it from results; every other crawler, AI ones included,
 * is told to stay out.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/api/", "/resume"] },
      { userAgent: ["Googlebot", "Bingbot"], allow: "/", disallow: ["/admin", "/api/"] },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}

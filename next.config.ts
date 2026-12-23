import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the résumé is shared by link only: no search results, snippets, caching or AI use
  async headers() {
    return [
      {
        source: "/resume",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow, noarchive, nosnippet, noimageindex, noai, noimageai" }],
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;

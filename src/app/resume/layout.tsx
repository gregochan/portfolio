import type { Metadata } from "next";

/** The résumé is shared by link only: keep it out of search results and AI tools. */
export const metadata: Metadata = {
  title: "Résumé — Gregory Chan",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noimageindex: true,
    googleBot: { index: false, follow: false, noimageindex: true, "max-snippet": 0, "max-image-preview": "none" },
  },
};

export default function ResumeLayout({ children }: { children: React.ReactNode }) {
  return children;
}

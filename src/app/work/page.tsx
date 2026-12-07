import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { WorkGrid } from "@/components/site/work-grid";

export const metadata: Metadata = {
  title: "Work — Gregory Chan",
  description: "Identities, packaging, campaigns and spaces, for clients in Vancouver, Hong Kong and beyond.",
};

export default function WorkPage() {
  return (
    <main className="site">
      <Nav />
      <section className="wp-head site-grid">
        <h1>Work</h1>
        <p className="lede">
          Identities, packaging, campaigns and spaces, for clients in Vancouver, Hong Kong and beyond. Each one started
          with a conversation.
        </p>
      </section>
      <WorkGrid />
      <Footer />
    </main>
  );
}

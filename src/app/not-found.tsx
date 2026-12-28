import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { KernGame } from "@/components/site/kern-game";

export const metadata: Metadata = {
  title: "Off the grid — Gregory Chan",
  robots: { index: false },
};

/** 404: someone bumped the kerning. Drag the numbers back into place. */
export default function NotFound() {
  return (
    <main className="site">
      <Nav />
      <section className="nf" aria-labelledby="nf-title">
        <KernGame />
        <div className="nf-links">
          <span className="mono">Or take a shortcut</span>
          <Link href="/">Home</Link>
          <Link href="/work">Selected work</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Start a project</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

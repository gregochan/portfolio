import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PageHead } from "@/components/site/page-head";
import { ClientList } from "@/components/site/client-list";
import { about, site } from "@/config/portfolio";

export const metadata: Metadata = {
  title: "About — Gregory Chan",
  description: about.intro[0],
};

export default function AboutPage() {
  return (
    <main className="site">
      <Nav />
      <PageHead title="About" lede={about.lede} />

      <section className="story site-grid" aria-label="Intro">
        <div className="small story-label">
          {site.location}
          <br />
          Working worldwide
        </div>
        <div className="story-text">
          {about.intro.map((p, i) => (
            <p key={i} className={i === 0 ? "first" : undefined}>
              {p}
            </p>
          ))}
          <ul className="does">
            {about.does.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="clients-sec" aria-labelledby="clients-title">
        <div className="site-grid clients-head">
          <h2 className="serif" id="clients-title">
            Clients
          </h2>
          <p className="small grey">A few of the people I&apos;ve made things for.</p>
        </div>
        <ClientList clients={about.clients} />
      </section>

      <section className="numbers site-grid" aria-label="In numbers">
        {about.numbers.map((n) => (
          <div className="num" key={n.label}>
            <span className="num-v serif">{n.value}</span>
            <span className="num-l small">{n.label}</span>
          </div>
        ))}
      </section>

      <section className="about-cta site-grid">
        <p className="about-cta-line">Got a brand that has outgrown its website, or the other way round?</p>
        <div className="cv-links">
          <Link className="btn-acid" href="/contact">
            Work with me <span aria-hidden="true">→</span>
          </Link>
          <Link className="u small" href={site.resume}>
            Full résumé
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

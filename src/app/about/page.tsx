import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PageHead } from "@/components/site/page-head";
import { about, site } from "@/config/portfolio";

export const metadata: Metadata = {
  title: "About — Gregory Chan",
  description: about.lede,
};

function Rows({ rows }: { rows: { role: string; org: string; place: string; years: string }[] }) {
  return (
    <ul className="cv">
      {rows.map((r) => (
        <li key={r.role + r.years}>
          <span className="cv-role">{r.role}</span>
          <span className="cv-org">
            {r.org}, <span className="grey">{r.place}</span>
          </span>
          <span className="cv-years grey">{r.years}</span>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <main className="site">
      <Nav />
      <PageHead title="About" lede={about.lede} />

      <section className="story site-grid" aria-label="Story">
        <div className="small story-label">
          {site.location}
          <br />
          Working worldwide
        </div>
        <div className="story-text">
          {about.story.map((p, i) => (
            <p key={i} className={i === 0 ? "first" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </section>

      <section className="cv-sec site-grid" aria-labelledby="exp-title">
        <h2 className="serif" id="exp-title">
          Experience
        </h2>
        <div className="cv-body">
          <Rows rows={about.experience} />
          <h3 className="small cv-sub">Education</h3>
          <Rows rows={about.education} />
        </div>
      </section>

      <section className="cv-sec site-grid" aria-labelledby="tools-title">
        <h2 className="serif" id="tools-title">
          Tools
        </h2>
        <div className="cv-body">
          <ul className="cv">
            {about.tools.map((t) => (
              <li key={t.group}>
                <span className="cv-role">{t.group}</span>
                <span className="cv-org">{t.items}</span>
              </li>
            ))}
            <li>
              <span className="cv-role">Languages</span>
              <span className="cv-org">{about.languages}</span>
            </li>
          </ul>
          <div className="cv-links">
            <Link className="btn-acid" href="/contact">
              Work with me <span aria-hidden="true">→</span>
            </Link>
            <Link className="u small" href={site.resume}>
              Full résumé
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

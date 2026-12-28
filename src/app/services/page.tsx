import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PageHead } from "@/components/site/page-head";
import { GMark } from "@/components/site/g-mark";
import { faqs, offer, otherServices, phases } from "@/config/portfolio";

export const metadata: Metadata = {
  title: "Services — Gregory Chan",
  description:
    "Brand and website for small and medium businesses, designed and built together, with SEO, GEO and custom tools. Plus campaigns, motion, environmental graphics and design support.",
};

export default function ServicesPage() {
  return (
    <main className="site">
      <Nav />
      <PageHead
        title="Services"
        lede="One designer from the first logo sketch to a website that gets found — and the small tools that keep a business running."
      />

      <section className="offer" aria-labelledby="offer-title" data-scrub="through">
        <div className="orbs" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="small label">
          <span>The main offer</span>
          <span>(01)</span>
        </div>
        <div className="site-grid offer-top">
          <h2 id="offer-title" className="serif">
            {offer.title}
          </h2>
          <p className="offer-lede">{offer.lede}</p>
        </div>
        <ol className="site-grid parts">
          {offer.parts.map((p, i) => (
            <li key={p.name} className="part">
              <div className="small part-n">0{i + 1}</div>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
              {p.note && <p className="small part-note">{p.note}</p>}
            </li>
          ))}
        </ol>
        <div className="site-grid fit">
          <h3 className="small">A good fit if</h3>
          <ul>
            {offer.fit.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* the offer's call to action: a scrolling band under the green box, the whole bar one link */}
      <Link className="cta-band" href="/contact?need=Website" aria-label="Start a brand and website project">
        <span className="cta-track" aria-hidden="true">
          {Array.from({ length: 8 }, (_, k) => (
            <span className="cta-item" key={k}>
              Start a brand &amp; website project <span className="cta-arrow">→</span>
              <GMark className="cta-g" />
            </span>
          ))}
        </span>
      </Link>

      <div className="sv-block">
        <div className="sv-label small">
          <span>The process</span>
          <span>(02)</span>
        </div>
        <section className="steps-sec" aria-labelledby="how-title">
        <h2 id="how-title" className="serif sec-title">
          How it works
        </h2>
        <ol className="site-grid steps-grid">
          {phases.map((p, i) => (
            <li key={p.name}>
              <div className="small grey">Phase {i + 1}</div>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              <div className="small grey">{p.footer}</div>
            </li>
          ))}
        </ol>
      </section>

      </div>

      <div className="sv-block alt">
        <div className="sv-label small">
          <span>Single services</span>
          <span>(03)</span>
        </div>
        <section className="services site-grid" aria-labelledby="other-title">
        <h2 className="serif" id="other-title">
          Also
        </h2>
        <div className="small grey intro">Single-discipline projects and support, for businesses, agencies and in-house teams.</div>
        <div className="svc">
          {otherServices.map((s) => (
            <div className="srow" key={s.title}>
              <h4>
                {s.href ? (
                  <Link className="u" href={s.href}>
                    {s.title} →
                  </Link>
                ) : (
                  s.title
                )}
              </h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      </div>

      <div className="sv-block">
        <div className="sv-label small">
          <span>Questions & answers</span>
          <span>(04)</span>
        </div>
        <section className="faq site-grid" aria-labelledby="faq-title">
        <h2 className="serif" id="faq-title">
          Questions
        </h2>
        <div className="faq-list">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span aria-hidden="true" className="plus" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
      </div>

      <Footer />
    </main>
  );
}

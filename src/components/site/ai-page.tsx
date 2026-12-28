import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { AiHeader } from "@/components/site/ai-header";
import { AiMap } from "@/components/site/ai-map";
import { AiContact } from "@/components/site/ai-form";
import { GMark } from "@/components/site/g-mark";
import { site } from "@/config/portfolio";
import { aiPrices, type AiCopy } from "@/config/ai";
import "@/app/ai.css";

/*
 * AI advisory (/ai, /ai-zh). Separate from the portfolio's design on purpose. It borrows from the
 * documents the work produces: a process map, ruled tables, a letter. Lime is a highlighter here,
 * and only marks what AI handles.
 */

/** Page metadata, with each language pointing to the other. */
export function aiMetadata(c: AiCopy): Metadata {
  return {
    ...c.meta,
    alternates: { canonical: c.path, languages: { en: "/ai", "zh-Hant": "/ai-zh", "x-default": "/ai" } },
    openGraph: {
      title: c.meta.title,
      description: c.meta.description,
      url: `${site.url}${c.path}`,
      type: "website",
      locale: c.lang === "zh" ? "zh_HK" : "en_CA",
      siteName: "Gregory Chan",
    },
  };
}

/** "|" in the copy marks a line break. */
const lines = (s: string) =>
  s.split("|").map((l, i) => (
    <React.Fragment key={i}>
      {i > 0 && <br />}
      {l}
    </React.Fragment>
  ));

export function AiPage({ c }: { c: AiCopy }) {
  const zh = c.lang === "zh";
  const url = `${site.url}${c.path}`;
  const otherLang = zh ? "en" : "zh-Hant";
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${url}#service`,
        name: `${site.name}, ${c.jobTitle}`,
        description: c.meta.description,
        url,
        founder: { "@type": "Person", name: site.name, url: site.url, jobTitle: c.jobTitle },
        areaServed: ["Vancouver", "British Columbia", "Hong Kong"],
        knowsAbout: c.serviceTypes,
        makesOffer: c.compare.names.map((name, i) => ({
          "@type": "Offer",
          name,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: i ? aiPrices.assessment : aiPrices.workshop,
            priceCurrency: "CAD",
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main id="top" className={`consult${zh ? " zh" : ""}`} lang={zh ? "zh-Hant" : "en"}>
      {zh && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300..700&display=swap"
          precedence="default"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <AiHeader c={c} />

      <section className="consult-hero consult-in">
        <h1>{lines(c.h1)}</h1>
        <div>
          <p>{c.intro}</p>
          <a className="consult-btn" href="#contact">
            {c.cta}
          </a>
        </div>
      </section>

      <section className="consult-in consult-example" id="example" aria-label={c.map.title}>
        <AiMap m={c.map} />
      </section>

      <section className="consult-letter" id="about" aria-labelledby="about-t">
        <div className="consult-in">
          <h2 id="about-t">{c.letter.title}</h2>
          <div>
            {c.letter.paras.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <footer>
              <GMark />
              <span>{c.letter.sign}</span>
            </footer>
          </div>
        </div>
      </section>

      <section className="consult-how" id="how" aria-labelledby="how-t">
        <div className="consult-in">
          <h2 id="how-t">{c.how.title}</h2>
          <table>
            <thead>
              <tr>
                <td />
                <th scope="col">{c.how.cols[0]}</th>
                <th scope="col">{c.how.cols[1]}</th>
              </tr>
            </thead>
            <tbody>
              {c.how.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">{r.name}</th>
                  <td data-l={c.how.cols[0]}>{r.does}</td>
                  <td data-l={c.how.cols[1]}>{r.gets}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="consult-prices" id="prices" aria-labelledby="prices-t">
        <div className="consult-in">
          <h2 id="prices-t">{c.compare.title}</h2>
          <table>
            <thead>
              <tr>
                <td />
                {c.compare.names.map((n) => (
                  <th scope="col" key={n}>
                    {n}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.compare.rows.map((r) => (
                <tr key={r.label} className={r.price ? "price" : undefined}>
                  <th scope="row">{r.label}</th>
                  <td data-l={r.label}>{lines(r.a)}</td>
                  <td data-l={r.label}>{lines(r.b)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td />
                {c.compare.names.map((n, i) => (
                  <td key={n}>
                    <a className="consult-btn" href="#contact" data-interest={c.form.options[i].value} aria-label={`${c.compare.ask}: ${n}`}>
                      {c.compare.ask}
                    </a>
                  </td>
                ))}
              </tr>
            </tfoot>
          </table>
          <p className="consult-note">{c.compare.note}</p>
        </div>
      </section>

      <section className="consult-band" aria-labelledby="band-t">
        <div className="consult-in">
          <h2 id="band-t">{lines(c.band.title)}</h2>
          <div>
            <p>{c.band.body}</p>
            <a className="consult-btn" href="#contact">
              {c.cta}
            </a>
          </div>
        </div>
      </section>

      <section className="consult-faq" id="faq" aria-labelledby="faq-t">
        <div className="consult-in">
          <h2 id="faq-t">{c.faqTitle}</h2>
          <dl>
            {c.faqs.map((f) => (
              <div key={f.q}>
                <dt>{f.q}</dt>
                <dd>{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <AiContact c={c} />

      <footer className="consult-foot consult-in">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
        <a href={site.linkedin} target="_blank" rel="noopener">
          LinkedIn
        </a>
        <Link href="/">{c.portfolio}</Link>
        <Link href={c.other.href} hrefLang={otherLang} lang={otherLang}>
          {c.other.label}
        </Link>
      </footer>
    </main>
  );
}

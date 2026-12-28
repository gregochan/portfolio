import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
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
          priceSpecification: { "@type": "PriceSpecification", minPrice: i ? aiPrices.assessment : aiPrices.workshop, priceCurrency: "CAD" },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <main className={`adv${zh ? " zh" : ""}`} lang={zh ? "zh-Hant" : "en"}>
      {zh && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300..700&family=Noto+Serif+TC:wght@400;500&display=swap"
          precedence="default"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="adv-bar adv-in">
        <Link href={c.path} className="adv-name">
          <GMark /> {site.name}
        </Link>
        <nav>
          <a href="#how">{c.nav.how}</a>
          <a href="#prices">{c.nav.price}</a>
          <a href="#faq">{c.nav.faq}</a>
          <a href="#contact" className="keep">
            {c.nav.contact}
          </a>
          <Link href={c.other.href} hrefLang={otherLang} lang={otherLang} className="keep">
            {c.other.label}
          </Link>
        </nav>
      </header>

      <section className="adv-hero adv-in">
        <h1>{lines(c.h1)}</h1>
        <div>
          <p>{c.intro}</p>
          <a className="adv-btn" href="#contact">
            {c.cta}
          </a>
        </div>
      </section>

      <div className="adv-in">
        <AiMap m={c.map} />
      </div>

      <section className="adv-letter adv-in" aria-label={c.letter.label}>
        <div>
          {c.letter.paras.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <footer>
            <GMark />
            <span>{c.letter.sign}</span>
          </footer>
        </div>
      </section>

      <section className="adv-how adv-in" id="how" aria-labelledby="how-t">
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
      </section>

      <section className="adv-prices adv-in" id="prices" aria-labelledby="prices-t">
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
                <td>{lines(r.a)}</td>
                <td>{lines(r.b)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="adv-note">{c.compare.note}</p>
      </section>

      <section className="adv-faq adv-in" id="faq" aria-labelledby="faq-t">
        <h2 id="faq-t">{c.faqTitle}</h2>
        <dl>
          {c.faqs.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <AiContact c={c} />

      <footer className="adv-foot adv-in">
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

import Link from "next/link";
import type { Metadata } from "next";
import { ContactForm } from "@/components/site/contact-form";
import { GMark } from "@/components/site/g-mark";
import { site } from "@/config/portfolio";
import { aiPrices, type AiCopy } from "@/config/ai";
import "@/app/ai.css";

/*
 * AI for business (/ai, /ai-zh). A standalone advisory page with its own calmer look:
 * its own header and footer, warm paper, deep green and a restrained lime accent.
 */

/** Page metadata for /ai and /ai-zh, with each page pointing to the other language. */
export function aiMetadata(c: AiCopy): Metadata {
  return {
    title: c.meta.title,
    description: c.meta.description,
    keywords: c.meta.keywords,
    alternates: {
      canonical: c.path,
      languages: { en: "/ai", "zh-Hant": "/ai-zh", "x-default": "/ai" },
    },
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

function Head({ n, label, title, intro }: { n: string; label: string; title: string; intro?: string }) {
  return (
    <header className="aip-head">
      <p className="aip-eyebrow">
        <span>{n}</span>
        {label}
      </p>
      <h2 className="aip-h2">{title}</h2>
      {intro && <p className="aip-intro">{intro}</p>}
    </header>
  );
}

export function AiPage({ c }: { c: AiCopy }) {
  const zh = c.lang === "zh";
  const url = `${site.url}${c.path}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${url}#service`,
        name: c.title,
        description: c.meta.description,
        url,
        inLanguage: zh ? "zh-Hant" : "en",
        provider: { "@type": "Person", name: site.name, url: site.url, jobTitle: c.provider },
        areaServed: ["Vancouver", "British Columbia", "Hong Kong"],
        serviceType: c.serviceTypes,
        offers: c.price.offers.map((o, i) => ({
          "@type": "Offer",
          name: o.name,
          description: o.for,
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: i === 0 ? aiPrices.workshop.cad : aiPrices.assessment.cad,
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
  const amount = (a: string) =>
    c.price.fromAfter ? (
      <>
        {a}
        <small> {c.price.from}</small>
      </>
    ) : (
      <>
        <small>{c.price.from} </small>
        {a}
      </>
    );

  return (
    <main className={`aip${zh ? " zh" : ""}`} lang={zh ? "zh-Hant" : "en"}>
      {zh && (
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300..700&family=Noto+Serif+TC:wght@400;500&display=swap"
          precedence="default"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* header */}
      <header className="aip-bar">
        <Link href={c.path} className="aip-logo" aria-label={`${site.name} — ${c.ui.brand}`}>
          <GMark className="aip-g" />
          <span>
            {site.name}
            <em>{c.ui.brand}</em>
          </span>
        </Link>
        <nav className="aip-nav" aria-label={c.ui.brand}>
          <a href="#approach">{c.ui.nav.approach}</a>
          <a href="#capabilities">{c.ui.nav.capabilities}</a>
          <a href="#engagements">{c.ui.nav.engagements}</a>
          <a href="#faq">{c.ui.nav.faq}</a>
        </nav>
        <div className="aip-bar-r">
          <Link className="aip-lang" href={c.switchHref} hrefLang={zh ? "en" : "zh-Hant"} lang={zh ? "en" : "zh-Hant"}>
            {c.switchLabel}
          </Link>
          <a className="aip-btn small" href="#book">
            <span className="aip-long">{c.price.cta}</span>
            <span className="aip-short">{zh ? "預約通話" : "Book a call"}</span>
          </a>
        </div>
      </header>

      {/* hero */}
      <section className="aip-hero">
        <div className="aip-hero-l">
          <p className="aip-pill">
            <span className="aip-dot" />
            {c.ui.eyebrow}
          </p>
          <h1 className="aip-h1">{c.ui.heroTitle}</h1>
          <p className="aip-lede">{c.ui.heroLede}</p>
          <div className="aip-ctas">
            <a className="aip-btn" href="#book">
              {c.price.cta} <span aria-hidden="true">→</span>
            </a>
            <a className="aip-btn ghost" href="#engagements">
              {c.ui.secondaryCta}
            </a>
          </div>
          <p className="aip-trust">{c.ui.trust.join("  ·  ")}</p>
        </div>
        <aside className="aip-cred" aria-label={c.ui.credTitle}>
          <p className="aip-cred-t">{c.ui.credTitle}</p>
          {c.numbers.map((n) => (
            <div className="aip-stat" key={n.label}>
              <span className="aip-stat-v">{n.value}</span>
              <span className="aip-stat-l">{n.label}</span>
            </div>
          ))}
          <p className="aip-cred-note">{c.ui.credNote}</p>
        </aside>
      </section>

      {/* why */}
      <section className="aip-why">
        <p className="aip-eyebrow center">
          <span>01</span>
          {c.whyLabel}
        </p>
        <blockquote className="aip-quote">{c.why[0]}</blockquote>
        <div className="aip-why-cols">
          {c.why.slice(1).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      {/* approach */}
      <section className="aip-sec" id="approach">
        <Head n="02" label={c.ui.nav.approach} title={c.howTitle} />
        <ol className="aip-steps">
          {c.how.map((p, i) => (
            <li key={p.name}>
              <span className="aip-step-n">0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.body}</p>
              <span className="aip-step-f">{p.footer}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* capabilities */}
      <section className="aip-sec tint" id="capabilities">
        <Head n="03" label={c.whatTitle} title={c.whatIntro} />
        <div className="aip-caps">
          {c.what.map((s, i) => (
            <article key={s.title} className="aip-cap">
              <span className="aip-cap-n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* engagements */}
      <section className="aip-sec" id="engagements">
        <Head n="04" label={c.price.label} title={c.price.title} />
        <div className="aip-offers">
          {c.price.offers.map((o) => (
            <article key={o.name} className={`aip-offer${o.featured ? " featured" : ""}`}>
              <p className="aip-for">{o.for}</p>
              <h3>{o.name}</h3>
              <p className="aip-amount">{amount(o.amount)}</p>
              {o.alt && <p className="aip-alt">{o.alt}</p>}
              <ul>
                {o.includes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <a className={`aip-btn${o.featured ? " light" : " ghost"}`} href="#book">
                {c.price.cta} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
        <p className="aip-credit">
          <strong>{c.price.note}</strong> {c.price.after}
        </p>
      </section>

      {/* faq */}
      <section className="aip-sec tint aip-faq" id="faq">
        <Head n="05" label={c.ui.nav.faq} title={c.faqTitle} />
        <div className="aip-qs">
          {c.faqs.map((f) => (
            <details key={f.q}>
              <summary>
                {f.q}
                <span className="aip-plus" aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* booking */}
      <section className="aip-book" id="book" aria-labelledby="aip-book-t">
        <div className="aip-book-l">
          <p className="aip-eyebrow light">
            <span>06</span>
            {c.ui.brand}
          </p>
          <h2 id="aip-book-t" className="aip-h2">
            {c.formTitle}
          </h2>
          <p className="aip-book-lede">{c.formLede}</p>
          <dl className="aip-facts">
            {c.side.map((s) => (
              <div key={s.b}>
                <dt>{s.b}</dt>
                <dd>{s.p}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="aip-formcard">
          <ContactForm lang={c.lang} defaultNeeds={["AI for business"]} />
        </div>
      </section>

      <footer className="aip-foot">
        <div className="aip-foot-l">
          <GMark className="aip-g" />
          <p>
            <strong>{site.name}</strong>
            <br />
            {c.ui.footer}
          </p>
        </div>
        <div className="aip-foot-r">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.linkedin} target="_blank" rel="noopener">
            LinkedIn
          </a>
          <Link href="/">{c.ui.portfolio}</Link>
          <Link href={c.switchHref} hrefLang={zh ? "en" : "zh-Hant"}>
            {c.switchLabel}
          </Link>
        </div>
        <p className="aip-copy">© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </main>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { ContactForm } from "@/components/site/contact-form";
import { site } from "@/config/portfolio";
import { aiPrices, type AiCopy } from "@/config/ai";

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

function Label({ text, n }: { text: string; n: string }) {
  return (
    <div className="sv-label small">
      <span>{text}</span>
      <span>({n})</span>
    </div>
  );
}

export function AiPage({ c }: { c: AiCopy }) {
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
        inLanguage: c.lang === "zh" ? "zh-Hant" : "en",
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
  const zh = c.lang === "zh";

  return (
    <main className={`site ai-page${zh ? " zh" : ""}`} lang={zh ? "zh-Hant" : "en"}>
      {zh && (
        // Chinese faces for this page only; React moves the stylesheet into <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@300..700&family=Noto+Serif+TC:wght@400;500&display=swap"
          precedence="default"
        />
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />

      <section className="wp-head site-grid ai-head">
        <h1>{c.title}</h1>
        <div className="lede">
          <p>{c.lede}</p>
          <Link className="ai-switch small" href={c.switchHref} hrefLang={zh ? "en" : "zh-Hant"} lang={zh ? "en" : "zh-Hant"}>
            {c.switchLabel} →
          </Link>
        </div>
      </section>

      <div className="sv-block">
        <Label text={c.whyLabel} n="01" />
        <section className="ai-why site-grid" aria-label={c.whyLabel}>
          {c.why.map((p, i) => (
            <p key={i} className={i === 0 ? "first serif" : undefined}>
              {p}
            </p>
          ))}
        </section>
        <section className="numbers site-grid" aria-label="In numbers">
          {c.numbers.map((n) => (
            <div className="num" key={n.label}>
              <span className="num-v serif">{n.value}</span>
              <span className="num-l small">{n.label}</span>
            </div>
          ))}
        </section>
      </div>

      <div className="sv-block alt">
        <Label text={c.howTitle} n="02" />
        <section className="steps-sec" aria-labelledby="ai-how">
          <h2 id="ai-how" className="serif sec-title">
            {c.howTitle}
          </h2>
          <ol className="site-grid steps-grid">
            {c.how.map((p, i) => (
              <li key={p.name}>
                <div className="small grey">
                  {c.phaseWord} {i + 1}
                </div>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
                <div className="small grey">{p.footer}</div>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <div className="sv-block">
        <Label text={c.whatTitle} n="03" />
        <section className="services site-grid" aria-labelledby="ai-what">
          <h2 className="serif" id="ai-what">
            {c.whatTitle}
          </h2>
          <div className="small grey intro">{c.whatIntro}</div>
          <div className="svc">
            {c.what.map((s) => (
              <div className="srow" key={s.title}>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="ai-offer" aria-labelledby="ai-price">
        <div className="small label">
          <span>{c.price.label}</span>
          <span>(04)</span>
        </div>
        <h2 id="ai-price" className="serif ai-offer-title">
          {c.price.title}
        </h2>
        <div className="ai-cards">
          {c.price.offers.map((o) => (
            <article key={o.name} className={`ai-card${o.featured ? " featured" : ""}`}>
              <p className="ai-for small">{o.for}</p>
              <h3 className="serif">{o.name}</h3>
              <p className="ai-amount serif">
                {c.price.fromAfter ? (
                  <>
                    {o.amount}
                    <small> {c.price.from}</small>
                  </>
                ) : (
                  <>
                    <small>{c.price.from} </small>
                    {o.amount}
                  </>
                )}
              </p>
              {o.alt && <p className="ai-alt">{o.alt}</p>}
              <ul>
                {o.includes.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="ai-offer-foot">
          <div>
            <p className="ai-note">{c.price.note}</p>
            <p className="ai-after small">{c.price.after}</p>
          </div>
          <a className="btn-acid ai-cta" href="#book">
            {c.price.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      <div className="sv-block">
        <Label text={c.faqTitle} n="05" />
        <section className="faq site-grid" aria-labelledby="ai-faq">
          <h2 className="serif" id="ai-faq">
            {c.faqTitle}
          </h2>
          <div className="faq-list">
            {c.faqs.map((f) => (
              <details key={f.q}>
                <summary>
                  {f.q}
                  <span className="plus" aria-hidden="true" />
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <div className="sv-block alt" id="book">
        <Label text={c.formTitle} n="06" />
        <section className="contact site-grid ai-book" aria-labelledby="ai-book">
          <aside className="contact-side small">
            <h2 id="ai-book" className="serif ai-book-title">
              {c.formTitle}
            </h2>
            <p className="ai-book-lede">{c.formLede}</p>
            {c.side.map((s) => (
              <div key={s.b}>
                <b>{s.b}</b>
                <p>{s.p}</p>
              </div>
            ))}
          </aside>
          <div className="contact-main">
            <ContactForm lang={c.lang} defaultNeeds={["AI for business"]} />
          </div>
        </section>
      </div>

      <Footer cta={false} />
    </main>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { projects } from "@/config/portfolio";
import { caseStudies, type Shot } from "@/config/case-studies";

function Figure({ s, priority, sizes }: { s: Shot; priority?: boolean; sizes?: string }) {
  return (
    <figure className={`cs-shot ${s.size}`} data-reveal="image">
      <div className="cs-img" style={{ aspectRatio: s.ratio ?? `${s.w} / ${s.h}` }}>
        <Image
          src={s.src}
          alt={s.alt}
          fill
          priority={priority}
          sizes={sizes ?? (s.size === "half" ? "(max-width: 767px) 100vw, 50vw" : "100vw")}
        />
      </div>
      {s.caption && <figcaption className="small grey">{s.caption}</figcaption>}
    </figure>
  );
}

/** A project page: title, meta, hero, story sections with their images, and a link to the next project. */
export function CaseStudy({ slug }: { slug: string }) {
  const i = projects.findIndex((x) => x.slug === slug);
  const cs = caseStudies[slug];
  if (i < 0 || !cs) return null;
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <main className="site cs">
      <Nav />

      <section className="cs-head site-grid">
        <Link className="small cs-back" href="/work">
          ← All work
        </Link>
        <h1>{p.name}</h1>
        <p className="lede">{cs.headline}</p>
      </section>

      <dl className="cs-meta site-grid">
        <div>
          <dt className="small grey">Client</dt>
          <dd>{cs.client}</dd>
        </div>
        <div>
          <dt className="small grey">Year</dt>
          <dd>
            {cs.year}
            {cs.location && <span className="grey"> · {cs.location}</span>}
          </dd>
        </div>
        <div className="wide">
          <dt className="small grey">Role</dt>
          <dd>{cs.role.join(", ")}</dd>
        </div>
      </dl>

      <div className="cs-hero">
        <div className="cs-hero-img">
          <Image src={cs.hero.src} alt={cs.hero.alt} fill priority sizes="100vw" />
        </div>
      </div>

      <section className="story site-grid cs-intro" aria-label="Overview">
        <div className="small story-label">Overview</div>
        <div className="story-text">
          <p className="first">{cs.intro}</p>
        </div>
      </section>

      {cs.sections.map((sec) => (
        <section className="cs-sec" key={sec.title} aria-label={sec.title}>
          <div className="story site-grid">
            <h2 className="small story-label">{sec.title}</h2>
            <div className="story-text">
              {sec.body.map((b, k) => (
                <p key={k}>{b}</p>
              ))}
            </div>
          </div>
          {sec.shots && (
            <div className="cs-gallery">
              {sec.shots.map((s) => (
                <Figure key={s.src} s={s} />
              ))}
            </div>
          )}
        </section>
      ))}

      <section className="story site-grid cs-delivered" aria-label="Delivered">
        <h2 className="small story-label">Delivered</h2>
        <div className="story-text">
          <ul className="does">
            {cs.delivered.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>

      <Link className="cs-next site-grid" href={`/work/${next.slug}`} aria-label={`Next project: ${next.name}`}>
        <span className="small grey cs-next-label">Next project</span>
        <span className="cs-next-name serif">
          {next.name} <span aria-hidden="true">→</span>
        </span>
        <span className="cs-next-img">
          <Image src={next.image} alt="" fill sizes="(max-width: 767px) 100vw, 33vw" />
        </span>
      </Link>

      <Footer />
    </main>
  );
}

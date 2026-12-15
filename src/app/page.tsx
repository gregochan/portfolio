import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { HeroPile } from "@/components/site/hero-pile";
import { Ribbon, Reel } from "@/components/site/scroll-pieces";
import { ProjectCard } from "@/components/site/project-card";
import { Process } from "@/components/site/process";
import { Footer } from "@/components/site/footer";
import { projects, services, site } from "@/config/portfolio";

function About() {
  // {phrase} in the copy is set in italic serif
  const [before, rest] = site.about.split("{");
  const [phrase, after] = rest.split("}");
  return (
    <section className="statement" id="about" aria-labelledby="about-label" data-scrub="through">
      <Ribbon />
      <div className="small label">
        <span id="about-label">About</span>
        <Link className="u" href="/about">
          More about me →
        </Link>
      </div>
      <p className="big">
        {before}
        <span className="it">{phrase}</span>
        {after}
      </p>
    </section>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const more = projects.filter((p) => !p.featured);
  const [a, b, c, d] = featured;
  const mc = projects.find((p) => p.slug === "millennium-city")!;
  const rino = projects.find((p) => p.slug === "rinoart")!;
  const aura = projects.find((p) => p.slug === "aura")!;

  return (
    <main className="site">
      <Nav />
      <HeroPile name={site.name}>
        <div className="avail small">
          <b>
            <span className="dot" />
            Availability
          </b>
          {site.availability}{" "}
          <Link className="u" href="/contact">
            Let&apos;s work together.
          </Link>
        </div>
        <div className="role small">
          {site.role} · {site.location}
        </div>
      </HeroPile>

      <About />

      <section className="work" aria-label="Selected work">
        <div className="site-grid row r1">
          <ProjectCard project={a} className="a" priority />
          <ProjectCard project={b} className="b" sizes="(max-width: 767px) 100vw, 40vw" />
        </div>
        <div className="site-grid row r2">
          <ProjectCard project={c} className="a" sizes="100vw" />
        </div>
        <div className="site-grid row r3">
          <ProjectCard project={d} className="a" />
          <div className="b">
            <div className="moretile">
              <div className="small">More work</div>
              <ul>
                {more.map((p) => (
                  <li key={p.slug}>
                    <a href={p.href} target="_blank" rel="noopener">
                      {p.name}
                    </a>
                  </li>
                ))}
              </ul>
              <Link className="btn-acid" href="/work">
                View all work <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="moretile-spacer" />
          </div>
        </div>
      </section>
      <Reel
        title="What I make"
        items={[
          {
            left: "Look",
            right: "at",
            line: "Brands people remember: identities, packaging and type that hold together everywhere they show up.",
            project: rino.name,
            href: rino.href,
            image: rino.image,
          },
          {
            left: "Click",
            right: "on",
            line: "Websites and tools people actually use, built to be found on Google and in AI answers.",
            project: aura.name,
            href: aura.href,
            image: aura.image,
            video: aura.video,
          },
          {
            left: "Walk",
            right: "through",
            line: "Spaces, hoardings and installations you can stand inside.",
            project: mc.name,
            href: mc.href,
            image: mc.image,
          },
        ]}
      />      <div className="rule" />

      <Process />

      <section className="services site-grid" id="services" aria-labelledby="services-title">
        <h2 className="serif" id="services-title">
          Services
        </h2>
        <div className="small grey intro">
          Most projects mix a few of these. Not sure which you need? That&apos;s what the first call is for.
          <br />
          <Link className="u ink" href="/services">
            All services →
          </Link>
        </div>
        <div className="svc">
          {services.map((s) => (
            <div className="srow" key={s.title}>
              <h4>{s.title}</h4>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

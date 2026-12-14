import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { HeroGlass } from "@/components/site/hero-glass";
import { ProjectCard } from "@/components/site/project-card";
import { Process } from "@/components/site/process";
import { Footer } from "@/components/site/footer";
import { projects, services, site } from "@/config/portfolio";

function About() {
  // {phrase} in the copy is set in italic serif
  const [before, rest] = site.about.split("{");
  const [phrase, after] = rest.split("}");
  return (
    <section className="statement" id="about" aria-labelledby="about-label">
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

  return (
    <main className="site">
      <Nav />
      <HeroGlass name={site.name}>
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
          {site.role}
          <br />
          {site.location}
        </div>
      </HeroGlass>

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
      <div className="rule" />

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

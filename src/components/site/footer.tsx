import Link from "next/link";
import { site } from "@/config/portfolio";
import { StatusBar } from "./status-bar";
import { GMark } from "./g-mark";

export function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <>
      <StatusBar />
      <footer className="footer" id="contact">
        <div className="site-grid">
          <div className="cta">
            {cta && (
              <>
                Got a project in mind?
                <br />
                Let&apos;s make it stand out.
                <br />
                <Link className="btn" href="/contact">
                  Get in touch
                </Link>
              </>
            )}
          </div>
          <GMark className="footer-mark" title="Gregory Chan" />
          <div className="col first">
            <h5>Studio</h5>
            {site.location}
            <br />
            Working worldwide
          </div>
          <div className="col">
            <h5>Connect</h5>
            <a className="u" href={site.linkedin} target="_blank" rel="noopener">
              LinkedIn
            </a>{" "}
            ·{" "}
            <Link className="u" href={site.resume}>
              Résumé
            </Link>
            <br />
            <a className="u" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </div>
        </div>
        <div className="wordmark" aria-hidden="true">
          {site.name}
        </div>
      </footer>
      <div className="fine">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>Designed and built by me, in Vancouver.</span>
      </div>
    </>
  );
}

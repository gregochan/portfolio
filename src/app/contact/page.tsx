import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { PageHead } from "@/components/site/page-head";
import { ContactForm } from "@/components/site/contact-form";
import { site } from "@/config/portfolio";

export const metadata: Metadata = {
  title: "Contact — Gregory Chan",
  description: "Start a project with Gregory Chan, graphic and brand designer in Vancouver.",
};

export default function ContactPage() {
  return (
    <main className="site">
      <Nav />
      <PageHead title="Contact" lede="Tell me a little about the business and what you'd like to change. I'll reply within two working days." />
      <section className="contact site-grid" aria-label="Contact form">
        <aside className="contact-side small">
          <div>
            <b>Availability</b>
            <p>
              <span className="dot" />
              {site.availability}
            </p>
          </div>
          <div>
            <b>Email</b>
            <p>
              <a className="u" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            </p>
          </div>
          <div>
            <b>Elsewhere</b>
            <p>
              <a className="u" href={site.linkedin} target="_blank" rel="noopener">
                LinkedIn
              </a>
            </p>
          </div>
          <div>
            <b>Studio</b>
            <p>
              {site.location}
              <br />
              Working worldwide
            </p>
          </div>
        </aside>
        <div className="contact-main">
          <ContactForm />
        </div>
      </section>
      <Footer cta={false} />
    </main>
  );
}

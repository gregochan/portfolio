import * as React from "react";

/** A thick white ribbon that draws itself as its section scrolls past. Parent sets --p. */
export function Ribbon() {
  return (
    <svg className="ribbon" viewBox="0 0 1440 640" preserveAspectRatio="none" aria-hidden="true">
      <path
        pathLength={1}
        d="M -60 470 C 160 480 250 170 470 150 C 720 128 700 470 500 450 C 310 430 420 120 780 150 C 1090 176 1120 560 1500 400"
      />
    </svg>
  );
}

/**
 * A pinned moment: two words slide apart while an image card grows to full width.
 * The section is tall; its sticky child stays on screen while --p runs 0 → 1.
 */
export function Reel({
  left,
  right,
  image,
  alt,
  href,
  caption,
}: {
  left: string;
  right: string;
  image: string;
  alt: string;
  href: string;
  caption: string;
}) {
  return (
    <section className="reel" data-scrub="pin" aria-label={caption}>
      <div className="reel-stick">
        <a className="reel-card" href={href} target="_blank" rel="noopener">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={alt} loading="lazy" />
        </a>
        <div className="reel-words serif" aria-hidden="true">
          <span className="w l">{left}</span>
          <span className="w r">{right}</span>
        </div>
        <div className="reel-cap small">
          <span>{caption}</span>
          <a className="u" href={href} target="_blank" rel="noopener">
            See the project ↗
          </a>
        </div>
      </div>
    </section>
  );
}

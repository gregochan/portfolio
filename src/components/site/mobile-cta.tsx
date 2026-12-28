"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

/**
 * Phones only: a floating "Start a project" pill. It rises in once the hero is behind you and drops
 * away when the footer's own call to action is on screen, so there's never two asks at once.
 * It floats clear of the bottom edge rather than spanning it, so Safari doesn't tint its bar from it.
 */
export function MobileCta() {
  const path = usePathname();
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    if (path === "/contact") return setShow(false);
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const footer = document.querySelector(".footer");
      const footerIn = footer ? footer.getBoundingClientRect().top < vh * 0.9 : false;
      setShow(window.scrollY > vh * 0.6 && !footerIn);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [path]);

  if (path === "/contact") return null;
  // on the AI pages the pill jumps to the booking form on the same page
  const ai = path === "/ai" || path === "/ai-zh";
  return (
    <Link href={ai ? "#book" : "/contact"} className={show ? "m-cta show" : "m-cta"} aria-hidden={!show} tabIndex={show ? 0 : -1}>
      <span className="m-cta-dot" aria-hidden="true" />
      {path === "/ai-zh" ? "預約初步通話" : ai ? "Book a call" : "Start a project"}
      <span aria-hidden="true">→</span>
    </Link>
  );
}

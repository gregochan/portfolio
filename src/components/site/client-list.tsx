"use client";

import { useRef, useState } from "react";

type Client = { name: string; what: string; where: string; image?: string; tag?: string };

/** Big typographic client list. On desktop, a row with an image shows it beside the cursor. */
export function ClientList({ clients }: { clients: Client[] }) {
  const wrap = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState<number | null>(null);

  const move = (e: React.PointerEvent) => {
    const el = wrap.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--cx", `${e.clientX - r.left}px`);
    el.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <ul className="clients" ref={wrap} onPointerMove={move} onPointerLeave={() => setActive(null)}>
      {clients.map((c, i) => (
        <li
          key={c.name + i}
          className={active === i ? "on" : undefined}
          onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.image ? i : null)}
        >
          <span className="cl-name serif">{c.name}</span>
          {c.image && (
            // on phones the picture sits in the row instead of following a cursor
            // eslint-disable-next-line @next/next/no-img-element
            <img className="cl-thumb" src={c.image} alt="" aria-hidden="true" loading="lazy" />
          )}
          <span className="cl-what">
            {c.what}
            {c.tag && <span className="cl-tag">{c.tag}</span>}
          </span>
          <span className="cl-where grey">{c.where}</span>
        </li>
      ))}
      {clients.map((c, i) =>
        c.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={c.name + i + "-img"}
            className={"cl-img" + (active === i ? " show" : "")}
            src={c.image}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        ) : null,
      )}
    </ul>
  );
}

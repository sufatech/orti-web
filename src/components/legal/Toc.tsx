"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

const phone = () => window.matchMedia("(max-width: 960px)").matches;

/** Contents of a legal page: highlights the section being read; on phones it starts collapsed and closes after choosing. */
export function Toc({ label, items }: { label: string; items: { id: string; title: string }[] }) {
  const details = useRef<HTMLDetailsElement>(null);
  const [current, setCurrent] = useState(-1);

  useLayoutEffect(() => {
    if (phone()) details.current!.open = false;
    details.current!.dataset.ready = ""; // until here the style sheet hides the list on phones, so the text below does not jump
  }, []);

  useEffect(() => {
    let ticking = false;
    const spy = () => {
      ticking = false;
      let now = -1;
      items.forEach((item, i) => {
        const head = document.getElementById(item.id);
        if (head && head.getBoundingClientRect().top <= 140) now = i;
      });
      setCurrent(now);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(spy);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [items]);

  const go = (e: React.MouseEvent, id: string) => {
    if (!phone()) return;
    e.preventDefault(); // close first, then go: the list collapsing would otherwise move the target
    details.current!.open = false;
    history.pushState(null, "", `#${id}`);
    const head = document.getElementById(id);
    head?.scrollIntoView();
    head?.focus({ preventScroll: true });
  };

  return (
    <details className="toc" id="toc" open ref={details}>
      <summary>
        {label}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 9.5l6 6 6-6" />
        </svg>
      </summary>
      <nav aria-label={label}>
        <ol>
          {items.map((item, i) => (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-current={i === current ? "location" : undefined} onClick={(e) => go(e, item.id)}>
                {item.title}
              </a>
            </li>
          ))}
        </ol>
      </nav>
    </details>
  );
}

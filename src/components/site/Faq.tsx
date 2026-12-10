"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

export type FaqEntry = { id?: string; q: string; a: React.ReactNode };

const onHash = (notify: () => void) => {
  window.addEventListener("hashchange", notify);
  return () => window.removeEventListener("hashchange", notify);
};

/** Questions that open and close. A link to a question's id (/#soru-pro) scrolls to it and opens it. */
export function Faq({ items }: { items: FaqEntry[] }) {
  const [toggled, setToggled] = useState<Record<number, boolean>>({});
  const hash = useSyncExternalStore(
    onHash,
    () => window.location.hash.slice(1),
    () => "",
  );
  const linked = items.findIndex((item) => item.id && item.id === hash);

  useEffect(() => {
    if (linked >= 0) document.getElementById(hash)?.scrollIntoView();
  }, [linked, hash]);

  return (
    <div>
      {items.map((item, i) => {
        const open = toggled[i] ?? i === linked;
        return (
          <div className={open ? "qa is-open" : "qa"} id={item.id} key={item.q}>
            <h3>
              <button type="button" id={`q${i + 1}`} aria-expanded={open} aria-controls={`a${i + 1}`} onClick={() => setToggled({ ...toggled, [i]: !open })}>
                {item.q}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </button>
            </h3>
            <div className="qa__panel" id={`a${i + 1}`} role="region" aria-labelledby={`q${i + 1}`}>
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

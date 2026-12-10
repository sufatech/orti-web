"use client";

import { useState } from "react";

/** Situation filter: shows one section or all of them; no reload, nothing stored. */
export function HubFilter({ label, options }: { label: string; options: { value: string; label: string }[] }) {
  const [active, setActive] = useState("");

  const pick = (value: string) => {
    setActive(value);
    document.querySelectorAll<HTMLElement>(".sit, #feat").forEach((group) => {
      group.hidden = value !== "" && group.dataset.sit !== value;
    });
  };

  return (
    <div className="chips" id="chips" role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={active === o.value} onClick={() => pick(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

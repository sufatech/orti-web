"use client";

import { useId } from "react";
import { Icon } from "@/components/site/Icon";

/** {name} placeholders in a text. */
export const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key]));

let last = 0;
/** Key of a row added by the visitor; the rows of the example have their own. */
export const newId = () => `r${++last}`;

/** A labelled text field; `inputMode="decimal"` for numbers, so every language's decimal mark can be typed. */
export function Field({ label, value, onChange, text = false, hint, hideLabel = false, placeholder }: { label: string; value: string; onChange: (value: string) => void; text?: boolean; hint?: string; hideLabel?: boolean; placeholder?: string }) {
  const id = useId();
  return (
    <div className={text ? "fld fld--text" : "fld"}>
      <label htmlFor={id} className={hideLabel ? "sr" : undefined}>
        {label}
      </label>
      <input id={id} type="text" inputMode={text ? "text" : "decimal"} dir={!text ? "ltr" : value ? "auto" : undefined} autoComplete="off" maxLength={text ? 40 : 14} placeholder={placeholder ?? (text ? undefined : "0")} value={value} aria-describedby={hint && `${id}h`} onFocus={(e) => e.target.select()} onChange={(e) => onChange(e.target.value)} />
      {hint && <small id={`${id}h`}>{hint}</small>}
    </div>
  );
}

export function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" className="calc__x" aria-label={label} onClick={onClick}>
      <Icon id="x" />
    </button>
  );
}

export function Tick({ label, checked, onChange }: { label: string; checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="tck">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

/** Two or three choices, as on the home page's split. */
export function Segments({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (i: number) => void }) {
  return (
    <div className="seg" style={{ "--n": options.length } as React.CSSProperties} data-on={value} role="group" aria-label={label}>
      {options.map((option, i) => (
        <button key={option} type="button" aria-pressed={value === i} onClick={() => onChange(i)}>
          {option}
        </button>
      ))}
    </div>
  );
}

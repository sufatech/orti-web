"use client";

import { useState } from "react";
import { CopyButton } from "@/components/guides/CopyButton";
import type { RentFields, ToolUi } from "@/content/tools";
import type { GuideLocale } from "@/i18n/translations";
import { divide, parseCents, parseNumber, plainAmount, rentByRoom } from "@/lib/calculators";
import { percent } from "@/lib/playground";
import { Field, fill, newId, RemoveButton, Segments } from "./parts";

type Row = { id: string; name: string; value: string; heads: string };

/** Rent by room size, or rent and bills by income. */
export function RentTool({ locale, f, ui, names }: { locale: GuideLocale; f: RentFields; ui: ToolUi; names: string[] }) {
  const [mode, setMode] = useState(0);
  const [total, setTotal] = useState(f.example.total);
  const [shared, setShared] = useState("50");
  const [rooms, setRooms] = useState<Row[]>(["20", "15", "15"].map((value, i) => ({ id: `m${i}`, name: "", value, heads: "1" })));
  const [earners, setEarners] = useState<Row[]>(f.example.incomes.map((value, i) => ({ id: `i${i}`, name: names[i], value, heads: "1" })));

  const byRoom = mode === 0;
  const [rows, setRows] = byRoom ? ([rooms, setRooms] as const) : ([earners, setEarners] as const);
  const label = byRoom ? f.room : f.person;
  const cents = parseCents(total, locale);
  const heads = (row: Row) => Math.max(1, Math.round(parseNumber(row.heads, locale)));
  const shares = byRoom
    ? rentByRoom(cents, rooms.map((r) => ({ size: parseNumber(r.value, locale), people: heads(r) })), parseNumber(shared, locale))
    : divide(cents, earners.map((e) => parseNumber(e.value, locale)));

  const nameOf = (row: Row, i: number) => row.name.trim() || fill(label, { n: i + 1 });
  const each = (row: Row, i: number) => (byRoom && heads(row) > 1 ? fill(f.each, { amount: plainAmount(Math.round(shares[i] / heads(row)), locale) }) : "");
  const edit = (id: string, change: Partial<Row>) => setRows(rows.map((r) => (r.id === id ? { ...r, ...change } : r)));
  const lines = rows.map((r, i) => `${nameOf(r, i)}: ${plainAmount(shares[i], locale)}${each(r, i) && ` (${each(r, i)})`}`);
  const clear = () => {
    setTotal("");
    setRows([newId(), newId()].map((id) => ({ id, name: "", value: "", heads: "1" })));
  };

  return (
    <div className="calc">
      <div className="sheet calc__in">
        <Segments label={f.modes.join(" / ")} options={f.modes} value={mode} onChange={setMode} />
        <div className="calc__row calc__row--2">
          <Field label={f.total} value={total} onChange={setTotal} />
          {byRoom && <Field label={f.shared} value={shared} onChange={setShared} hint={f.sharedHint} />}
        </div>
        <h2>{byRoom ? f.rooms : f.people}</h2>
        <ul className="calc__rows">
          {rows.map((r, i) => (
            <li key={r.id}>
              <div className={byRoom ? "calc__row" : "calc__row calc__row--2"}>
                <Field text label={byRoom ? f.roomName : f.name} placeholder={fill(label, { n: i + 1 })} value={r.name} onChange={(name) => edit(r.id, { name })} />
                <Field label={byRoom ? f.size : f.income} value={r.value} onChange={(value) => edit(r.id, { value })} />
                {byRoom && <Field label={f.heads} value={r.heads} onChange={(value) => edit(r.id, { heads: value })} />}
                {rows.length > 2 && <RemoveButton label={`${ui.remove}: ${nameOf(r, i)}`} onClick={() => setRows(rows.filter((x) => x.id !== r.id))} />}
              </div>
            </li>
          ))}
        </ul>
        <button type="button" className="calc__add" onClick={() => setRows([...rows, { id: newId(), name: "", value: "", heads: "1" }])}>
          + {byRoom ? f.addRoom : f.addPerson}
        </button>
        <button type="button" className="calc__clear" onClick={clear}>
          {ui.clear}
        </button>
      </div>

      <section className="calc__out" aria-label={f.result}>
        <h2>{f.result}</h2>
        <ul className="calc__pays" aria-live="polite">
          {rows.map((r, i) => (
            <li key={r.id}>
              <span>
                <bdi>{nameOf(r, i)}</bdi>
                <small>
                  {percent(cents ? Math.round((shares[i] / cents) * 1000) * 10 : 0, locale)}
                  {each(r, i) && ` · ${each(r, i)}`}
                </small>
              </span>
              <b className="num">
                <bdi>{plainAmount(shares[i], locale)}</bdi>
              </b>
            </li>
          ))}
        </ul>
        <CopyButton text={lines.join("\n")} label={ui.copy} done={ui.copied} />
      </section>
    </div>
  );
}

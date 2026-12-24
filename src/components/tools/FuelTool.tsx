"use client";

import { useState } from "react";
import { CopyButton } from "@/components/guides/CopyButton";
import type { FuelFields, ToolUi } from "@/content/tools";
import type { GuideLocale } from "@/i18n/translations";
import { fuelUsed, parseCents, parseNumber, plainAmount } from "@/lib/calculators";
import { numberFormat } from "@/lib/money";
import { Field, fill, Segments, Tick } from "./parts";

/** What a drive costs, and each person's part of it. */
export function FuelTool({ locale, f, ui }: { locale: GuideLocale; f: FuelFields; ui: ToolUi }) {
  const [unit, setUnit] = useState(0);
  const [typed, setTyped] = useState<string[]>(f.units[0].example);
  const [touched, setTouched] = useState(false);
  const [extras, setExtras] = useState("0");
  const [people, setPeople] = useState("4");
  const [round, setRound] = useState(false);
  const [driver, setDriver] = useState(true);

  const u = f.units[unit];
  const [distance, consumption, price] = typed.map((t) => parseNumber(t, locale));
  const used = fuelUsed(u.id, distance * (round ? 2 : 1), consumption);
  const fuel = Math.round(used * price * 100);
  const more = parseCents(extras, locale);
  const heads = Math.max(1, Math.round(parseNumber(people, locale)) - (driver ? 0 : 1));
  const each = Math.round((fuel + more) / heads);
  const amount = (cents: number) => plainAmount(cents, locale);

  const type = (i: number) => (value: string) => {
    setTyped(typed.map((t, n) => (n === i ? value : t)));
    setTouched(true);
  };
  const pick = (i: number) => {
    setUnit(i);
    if (!touched) setTyped(f.units[i].example);
  };
  const clear = () => {
    setTyped(["", "", ""]);
    setTouched(true);
    setExtras("");
  };

  return (
    <div className="calc">
      <div className="sheet calc__in">
        {f.units.length > 1 && <Segments label={f.unitLabel} options={f.units.map((x) => x.label)} value={unit} onChange={pick} />}
        <div className="calc__row calc__row--2">
          <Field label={u.distance} value={typed[0]} onChange={type(0)} />
          <Field label={u.consumption} value={typed[1]} onChange={type(1)} />
          <Field label={u.price} value={typed[2]} onChange={type(2)} />
          <Field label={f.extras} value={extras} onChange={setExtras} />
          <Field label={f.people} value={people} onChange={setPeople} />
        </div>
        <div className="calc__who">
          <Tick label={f.round} checked={round} onChange={setRound} />
          <Tick label={f.driver} checked={driver} onChange={setDriver} />
        </div>
        <button type="button" className="calc__clear" onClick={clear}>
          {ui.clear}
        </button>
      </div>

      <section className="calc__out" aria-label={f.result}>
        <h2>{f.result}</h2>
        <p className="calc__big num" aria-live="polite">
          <bdi>{amount(each)}</bdi>
        </p>
        <dl className="calc__sum">
          <div>
            <dt>{f.used}</dt>
            <dd className="num">
              {numberFormat(locale, { maximumFractionDigits: 1 }).format(used)} {u.volume}
            </dd>
          </div>
          <div>
            <dt>{f.fuelCost}</dt>
            <dd className="num">{amount(fuel)}</dd>
          </div>
          <div>
            <dt>{f.extras}</dt>
            <dd className="num">{amount(more)}</dd>
          </div>
          <div>
            <dt>{f.total}</dt>
            <dd className="num">{amount(fuel + more)}</dd>
          </div>
        </dl>
        <CopyButton text={fill(f.text, { fuel: amount(fuel), extras: amount(more), total: amount(fuel + more), each: amount(each) })} label={ui.copy} done={ui.copied} />
      </section>
    </div>
  );
}

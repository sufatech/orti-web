"use client";

import { useState } from "react";
import { CopyButton } from "@/components/guides/CopyButton";
import { Icon } from "@/components/site/Icon";
import type { SplitFields, ToolUi } from "@/content/tools";
import type { GuideLocale } from "@/i18n/translations";
import { parseCents, plainAmount, settleGroup } from "@/lib/calculators";
import { Field, fill, newId, RemoveButton, Tick } from "./parts";

type Person = { id: string; name: string };
/** `out`: ids of the people who do not share this expense. */
type Expense = { id: string; what: string; amount: string; payer: string; out: string[] };

/** Several expenses, several people: who pays whom. */
export function SplitTool({ locale, f, ui, names }: { locale: GuideLocale; f: SplitFields; ui: ToolUi; names: string[] }) {
  const [people, setPeople] = useState<Person[]>(names.map((name, i) => ({ id: `p${i}`, name })));
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: "e0", what: f.example[0], amount: "600", payer: "p0", out: [] },
    { id: "e1", what: f.example[1], amount: "90", payer: "p1", out: [] },
    { id: "e2", what: f.example[2], amount: "40", payer: "p2", out: ["p0"] },
  ]);

  const nameOf = (i: number) => people[i].name.trim() || fill(f.person, { n: i + 1 });
  const amount = (cents: number) => plainAmount(cents, locale);
  const result = settleGroup(
    expenses.map((e) => ({ amount: parseCents(e.amount, locale), payer: people.findIndex((p) => p.id === e.payer), shares: people.map((p) => !e.out.includes(p.id)) })),
    people.length,
  );
  const lines = result.payments.map((p) => fill(f.pay, { from: nameOf(p.from), to: nameOf(p.to), amount: amount(p.amount) }));

  const edit = (id: string, change: Partial<Expense>) => setExpenses(expenses.map((e) => (e.id === id ? { ...e, ...change } : e)));
  const removePerson = (id: string) => {
    const rest = people.filter((p) => p.id !== id);
    setPeople(rest);
    setExpenses(
      expenses.map((e) => {
        const out = e.out.filter((o) => o !== id);
        // Somebody has to share it: with nobody left, everybody is back in
        return { ...e, payer: e.payer === id ? rest[0].id : e.payer, out: out.length === rest.length ? [] : out };
      }),
    );
  };
  const clear = () => {
    const fresh = [newId(), newId()].map((id) => ({ id, name: "" }));
    setPeople(fresh);
    setExpenses([{ id: newId(), what: "", amount: "", payer: fresh[0].id, out: [] }]);
  };

  return (
    <div className="calc">
      <div className="sheet calc__in">
        <h2>{f.people}</h2>
        <ul className="calc__people">
          {people.map((p, i) => (
            <li key={p.id}>
              <Field text hideLabel label={`${f.name} ${i + 1}`} placeholder={fill(f.person, { n: i + 1 })} value={p.name} onChange={(name) => setPeople(people.map((x) => (x.id === p.id ? { ...x, name } : x)))} />
              {people.length > 2 && <RemoveButton label={`${ui.remove}: ${nameOf(i)}`} onClick={() => removePerson(p.id)} />}
            </li>
          ))}
        </ul>
        <button type="button" className="calc__add" onClick={() => setPeople([...people, { id: newId(), name: "" }])}>
          + {f.addPerson}
        </button>

        <h2>{f.expenses}</h2>
        <ul className="calc__rows">
          {expenses.map((e, n) => (
            <li key={e.id}>
              <div className="calc__row">
                <Field text label={f.what} value={e.what} onChange={(what) => edit(e.id, { what })} />
                <Field label={f.amount} value={e.amount} onChange={(value) => edit(e.id, { amount: value })} />
                <div className="fld">
                  <label htmlFor={`payer-${e.id}`}>{f.paidBy}</label>
                  <select id={`payer-${e.id}`} value={e.payer} onChange={(ev) => edit(e.id, { payer: ev.target.value })}>
                    {people.map((p, i) => (
                      <option key={p.id} value={p.id}>
                        {nameOf(i)}
                      </option>
                    ))}
                  </select>
                </div>
                {expenses.length > 1 && <RemoveButton label={`${ui.remove}: ${e.what || `${f.expenses} ${n + 1}`}`} onClick={() => setExpenses(expenses.filter((x) => x.id !== e.id))} />}
              </div>
              <fieldset className="calc__who">
                <legend>{f.sharedBy}</legend>
                {people.map((p, i) => (
                  <Tick
                    key={p.id}
                    label={nameOf(i)}
                    checked={!e.out.includes(p.id)}
                    onChange={(on) => {
                      if (!on && e.out.length === people.length - 1) return; // keep at least one person
                      edit(e.id, { out: on ? e.out.filter((o) => o !== p.id) : [...e.out, p.id] });
                    }}
                  />
                ))}
              </fieldset>
            </li>
          ))}
        </ul>
        <button type="button" className="calc__add" onClick={() => setExpenses([...expenses, { id: newId(), what: "", amount: "", payer: people[0].id, out: [] }])}>
          + {f.addExpense}
        </button>
        <button type="button" className="calc__clear" onClick={clear}>
          {ui.clear}
        </button>
      </div>

      <section className="calc__out" aria-label={f.result}>
        <h2>{f.result}</h2>
        <div aria-live="polite">
          {result.payments.length ? (
            <ul className="calc__pays">
              {result.payments.map((p, i) => (
                <li key={lines[i]}>
                  <span className="sr">{lines[i]}</span>
                  <span aria-hidden="true">
                    <bdi>{nameOf(p.from)}</bdi>
                    <Icon id="arrow" />
                    <bdi>{nameOf(p.to)}</bdi>
                  </span>
                  <b className="num" aria-hidden="true">
                    <bdi>{amount(p.amount)}</bdi>
                  </b>
                </li>
              ))}
            </ul>
          ) : (
            <p className="calc__even">{f.even}</p>
          )}
        </div>
        <div className="calc__scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">{f.name}</th>
                <th scope="col">{f.paid}</th>
                <th scope="col">{f.share}</th>
              </tr>
            </thead>
            <tbody>
              {people.map((p, i) => (
                <tr key={p.id}>
                  <th scope="row">
                    <bdi>{nameOf(i)}</bdi>
                  </th>
                  <td className="num">{amount(result.paid[i])}</td>
                  <td className="num">{amount(result.share[i])}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">{f.total}</th>
                <td className="num">{amount(result.total)}</td>
                <td className="num">{amount(result.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <CopyButton text={[...(lines.length ? lines : [f.even]), `${f.total}: ${amount(result.total)}`].join("\n")} label={ui.copy} done={ui.copied} />
      </section>
    </div>
  );
}

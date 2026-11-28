import { useState, type FormEvent } from "react";
import { DemoTag, Field, Pattern } from "../components/ui";
import { useApp } from "../lib/store";
import { money, todayISO, whatsappLink } from "../lib/util";

// DEMO trays — replace names and prices with real ones.
const TRAYS = [
  { id: "knafeh-tray", unit: "tray", price: 35, name: { en: "Knafeh tray (serves 10)", ar: "صينية كنافة (لـ ١٠ أشخاص)" } },
  { id: "baklava-kg", unit: "kg", price: 28, name: { en: "Mixed baklava", ar: "بقلاوة مشكلة" } },
  { id: "maamoul-kg", unit: "kg", price: 18, name: { en: "Maamoul (dates & walnut)", ar: "معمول (تمر وجوز)" } },
  { id: "halawet-kg", unit: "kg", price: 24, name: { en: "Halawet el jibn", ar: "حلاوة الجبن" } },
  { id: "mezze-tray", unit: "tray", price: 45, name: { en: "Cold mezze tray (serves 8)", ar: "صينية مازة باردة (لـ ٨ أشخاص)" } },
  { id: "grill-tray", unit: "tray", price: 70, name: { en: "Mixed grill tray (serves 6)", ar: "صينية مشاوي مشكلة (لـ ٦ أشخاص)" } },
] as const;

export default function Catering() {
  const { t, lang } = useApp();
  const [qty, setQty] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState(todayISO());
  const [people, setPeople] = useState("");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [link, setLink] = useState<string | null>(null);

  const step = (id: string, unit: string, dir: 1 | -1) =>
    setQty((cur) => {
      const inc = unit === "kg" ? 0.5 : 1;
      const v = Math.max(0, Math.round(((cur[id] ?? 0) + dir * inc) * 10) / 10);
      const next = { ...cur, [id]: v };
      if (!v) delete next[id];
      return next;
    });

  const estimate = TRAYS.reduce((a, tr) => a + (qty[tr.id] ?? 0) * tr.price, 0);
  const unitLabel = (u: string) => (u === "kg" ? t.perKg : t.perTray);
  const qtyLabel = (u: string, v: number) => (u === "kg" ? `${v} kg` : `× ${v}`);

  const validate = () => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = t.err.name;
    if (phone.replace(/\D/g, "").length < 7) e.phone = t.err.phone;
    if (!date || date < todayISO()) e.date = t.err.date;
    if (!Object.keys(qty).length) e.trays = t.err.tray;
    return e;
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      setLink(null);
      document.querySelector<HTMLElement>(".field.bad input, .trays-err")?.focus();
      return;
    }
    const lines = TRAYS.filter((tr) => qty[tr.id]).map((tr) => `• ${tr.name[lang]} — ${qtyLabel(tr.unit, qty[tr.id])}`);
    const msg = [
      t.msg.catering,
      ...lines,
      "",
      `${t.msg.estimate}: ${money(estimate)}`,
      `${t.msg.name}: ${name.trim()}`,
      `${t.msg.phone}: ${phone.trim()}`,
      `${t.msg.date}: ${date}`,
      ...(people.trim() ? [`${t.msg.people}: ${people.trim()}`] : []),
      ...(notes.trim() ? [`${t.msg.notes}: ${notes.trim()}`] : []),
    ].join("\n");
    setLink(whatsappLink(msg));
  };

  const blur = (key: string) => {
    const e = validate();
    setErrors((cur) => ({ ...cur, [key]: e[key] ?? "" }));
  };

  return (
    <section>
      <div className="wrap">
        <div className="eyebrow">{t.catEyebrow}</div>
        <h2 className="disp h1">{t.catTitle}</h2>
        <p className="lead muted">{t.catLead}</p>
        <p><DemoTag>{t.demoCatering}</DemoTag></p>

        <form className="catering" onSubmit={submit} noValidate>
          <div className="trays">
            {TRAYS.map((tr) => (
              <div className={`tray-card${qty[tr.id] ? " picked" : ""}`} key={tr.id}>
                <div className="tray-ph" aria-hidden="true"><Pattern /></div>
                <div className="min0">
                  <b>{tr.name[lang]}</b>
                  <small className="muted">{money(tr.price)} {unitLabel(tr.unit)}</small>
                </div>
                <div className="qty" role="group" aria-label={tr.name[lang]}>
                  <button type="button" onClick={() => step(tr.id, tr.unit, -1)} aria-label={t.decrease} disabled={!qty[tr.id]}>−</button>
                  <span className="qv">{qty[tr.id] ? qtyLabel(tr.unit, qty[tr.id]) : "0"}</span>
                  <button type="button" onClick={() => { step(tr.id, tr.unit, 1); setErrors((c) => ({ ...c, trays: "" })); }} aria-label={t.increase}>+</button>
                </div>
              </div>
            ))}
            {errors.trays && <p className="err trays-err" tabIndex={-1}>{errors.trays}</p>}
          </div>

          <div className="res">
            <h3 className="disp">{t.catForm}</h3>
            <div className="total"><span>{t.estimate}</span><span>{money(estimate)}</span></div>
            <p className="note">{t.estimateNote}</p>
            <div className="fields">
              <Field id="c-name" label={t.name} error={errors.name}>
                <input id="c-name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} onBlur={() => name && blur("name")} aria-invalid={!!errors.name} aria-describedby="c-name-err" />
              </Field>
              <Field id="c-phone" label={t.phoneField} error={errors.phone}>
                <input id="c-phone" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} onBlur={() => phone && blur("phone")} aria-invalid={!!errors.phone} aria-describedby="c-phone-err" />
              </Field>
              <Field id="c-date" label={t.catDate} error={errors.date}>
                <input id="c-date" type="date" min={todayISO()} value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={!!errors.date} />
              </Field>
              <Field id="c-people" label={t.catPeople}>
                <input id="c-people" inputMode="numeric" value={people} onChange={(e) => setPeople(e.target.value)} />
              </Field>
              <Field id="c-notes" label={t.notes} wide>
                <textarea id="c-notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </Field>
            </div>
            <button className="btn" type="submit">{t.catPrepare}</button>
            {link && (
              <div className="result">
                <p>{t.catReady}</p>
                <a className="btn" href={link} target="_blank" rel="noopener noreferrer">{t.openWa}</a>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

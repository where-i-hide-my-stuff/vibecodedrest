import { useState, type FormEvent } from "react";
import { RESTAURANT } from "../data/restaurant";
import { CopyButton, DemoTag, Field } from "../components/ui";
import { useApp } from "../lib/store";
import { todayISO, whatsappLink } from "../lib/util";

type Key = "name" | "phone" | "date" | "time";

export default function Contact() {
  const { t } = useApp();
  const [f, setF] = useState({ name: "", phone: "", date: todayISO(), time: "20:00", guests: "2", occ: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [link, setLink] = useState<string | null>(null);

  const rules: Record<Key, (v: string) => string | null> = {
    name: (v) => (v.trim().length >= 2 ? null : t.err.name),
    phone: (v) => (v.replace(/\D/g, "").length >= 7 ? null : t.err.phone),
    date: (v) => (v && v >= todayISO() ? null : t.err.date),
    time: (v) => (v ? null : t.err.time),
  };
  const check = (k: Key) => setErrors((e) => ({ ...e, [k]: rules[k](f[k]) ?? undefined }));
  const set = (k: keyof typeof f) => (v: string) => {
    setF((cur) => ({ ...cur, [k]: v }));
    // Clear an error as soon as the value becomes valid.
    if (k in rules && errors[k as Key] && !rules[k as Key](v)) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const next: Partial<Record<Key, string>> = {};
    (Object.keys(rules) as Key[]).forEach((k) => {
      const r = rules[k](f[k]);
      if (r) next[k] = r;
    });
    setErrors(next);
    if (Object.keys(next).length) {
      setLink(null);
      document.getElementById(`f-${Object.keys(next)[0]}`)?.focus();
      return;
    }
    const msg = [
      t.msg.booking,
      `${t.msg.name}: ${f.name.trim()}`,
      `${t.msg.phone}: ${f.phone.trim()}`,
      `${t.msg.date}: ${f.date}`,
      `${t.msg.time}: ${f.time}`,
      `${t.msg.guests}: ${f.guests}`,
      ...(f.occ.trim() ? [`${t.msg.occasion}: ${f.occ.trim()}`] : []),
      ...(f.notes.trim() ? [`${t.msg.notes}: ${f.notes.trim()}`] : []),
    ].join("\n");
    setLink(whatsappLink(msg));
  };

  const input = (k: Key, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <input
      id={`f-${k}`}
      value={f[k]}
      onChange={(e) => set(k)(e.target.value)}
      onBlur={() => f[k] && check(k)}
      aria-invalid={!!errors[k]}
      aria-describedby={`f-${k}-err`}
      {...props}
    />
  );

  return (
    <section>
      <div className="wrap">
        <div className="eyebrow">{t.contactEyebrow}</div>
        <h2 className="disp h1">{t.contactTitle}</h2>
        <div className="contact-grid">
          <div className="cards">
            <div className="cbox">
              <div className="lbl">{t.waPhone}</div>
              <div className="val" dir="ltr">{RESTAURANT.phoneDisplay}</div>
              <div className="row">
                <a className="small-btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{t.openWa}</a>
                <a className="small-btn" href={`tel:${RESTAURANT.phoneTel}`}>{t.call}</a>
                <CopyButton text={RESTAURANT.phoneTel} />
              </div>
            </div>
            <div className="cbox">
              <div className="lbl">{t.email}</div>
              <div className="val">{RESTAURANT.email}</div>
              <div className="row">
                <a className="small-btn" href={`mailto:${RESTAURANT.email}`}>{t.writeEmail}</a>
                <CopyButton text={RESTAURANT.email} />
              </div>
            </div>
            <div className="cbox">
              <div className="lbl">{t.address}</div>
              <div className="val">{t.addressVal}</div>
              {RESTAURANT.demoInfo && <p className="note mt"><DemoTag>{t.demoAddr}</DemoTag></p>}
            </div>
          </div>

          <form className="res" onSubmit={submit} noValidate>
            <div>
              <h3 className="disp">{t.resTitle}</h3>
              <p className="note">{t.resNote}</p>
            </div>
            <div className="fields">
              <Field id="f-name" label={t.name} error={errors.name}>{input("name", { autoComplete: "name" })}</Field>
              <Field id="f-phone" label={t.phoneField} error={errors.phone}>{input("phone", { type: "tel", inputMode: "tel", dir: "ltr", autoComplete: "tel" })}</Field>
              <Field id="f-date" label={t.date} error={errors.date}>{input("date", { type: "date", min: todayISO() })}</Field>
              <Field id="f-time" label={t.time} error={errors.time}>{input("time", { type: "time" })}</Field>
              <Field id="f-guests" label={t.guests}>
                <select id="f-guests" value={f.guests} onChange={(e) => set("guests")(e.target.value)}>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i} value={i + 1}>{t.guestsN(i + 1)}</option>
                  ))}
                </select>
              </Field>
              <Field id="f-occ" label={t.occasion}>
                <input id="f-occ" value={f.occ} onChange={(e) => set("occ")(e.target.value)} />
              </Field>
              <Field id="f-notes" label={t.notes} wide>
                <textarea id="f-notes" value={f.notes} onChange={(e) => set("notes")(e.target.value)} />
              </Field>
            </div>
            <button className="btn" type="submit">{t.prepareBooking}</button>
            {link && (
              <div className="result">
                <p>{t.bookingReady}</p>
                <a className="btn" id="res-link" href={link} target="_blank" rel="noopener noreferrer">{t.openWa}</a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

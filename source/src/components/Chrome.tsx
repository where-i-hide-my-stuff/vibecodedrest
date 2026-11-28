import { useEffect, useRef, useState } from "react";
import { DISHES } from "../data/menu";
import { RESTAURANT } from "../data/restaurant";
import { Link, useRouter, type Route } from "../lib/router";
import { LOOKS, useApp } from "../lib/store";
import { money, whatsappLink } from "../lib/util";
import { Field, OpenBadge, Sheet } from "./ui";

export function Header() {
  const { t, lang, setLang } = useApp();
  const { route } = useRouter();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [route]);
  const items: Route[] = ["home", "menu", "catering", "about", "contact"];
  return (
    <header className="top">
      <div className="wrap">
        <Link className="brand" to="home">
          <b>{t.brand}</b>
          <small>{t.brandSub}</small>
        </Link>
        <nav className={`main${open ? " open" : ""}`} id="nav" aria-label="Main">
          {items.map((r) => (
            <Link key={r} to={r} aria-current={route === r ? "page" : undefined}>
              {t.nav[r as keyof typeof t.nav]}
            </Link>
          ))}
        </nav>
        <button className="lang" type="button" onClick={() => setLang(lang === "ar" ? "en" : "ar")} aria-label={t.langSwitchLabel}>
          {t.langSwitch}
        </button>
        <button
          className="menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? t.closeMenu : t.openMenu}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = useApp();
  return (
    <footer>
      <div className="wrap">
        <div>
          <b>{t.brand}</b> · <span className="muted">{t.brandSub}</span>
          <div style={{ marginTop: ".5rem" }}><OpenBadge /></div>
        </div>
        <div className="muted" dir="ltr">
          {RESTAURANT.phoneDisplay} · {RESTAURANT.email}
        </div>
      </div>
    </footer>
  );
}

export function StyleSwitcher() {
  const { t, lang, look, setLook } = useApp();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    root.current?.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus();
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  return (
    <div className="switcher" ref={root}>
      {open && (
        <div className="sw-panel" id="sw-panel" role="radiogroup" aria-labelledby="sw-title">
          <h4 id="sw-title">{t.switchTitle}</h4>
          {LOOKS.map((l) => (
            <button key={l.id} className="look" type="button" role="radio" aria-checked={look === l.id} data-look={l.id} onClick={() => setLook(l.id)}>
              <span className="sw" style={{ background: l.bg, color: l.fg }} aria-hidden="true">ط</span>
              <span>
                <b>{l.name[lang]}</b>
                <small>{l.desc[lang]}</small>
              </span>
            </button>
          ))}
        </div>
      )}
      <button className="sw-btn" id="sw-btn" type="button" aria-expanded={open} aria-controls="sw-panel" aria-label={t.switchTitle} onClick={() => setOpen((o) => !o)}>
        <span className="sw-dot" aria-hidden="true" />
        <span className="sw-lbl">{t.switchBtn}</span>
      </button>
    </div>
  );
}

function orderMessage(t: ReturnType<typeof useApp>["t"], lang: "en" | "ar", order: Record<string, number>, total: number, c: { name: string; type: "pickup" | "delivery"; notes: string }) {
  const lines = Object.entries(order).map(([id, q]) => `• ${q} × ${DISHES[id].name[lang]} — ${money(DISHES[id].price * q)}`);
  const parts = [t.msg.order, ...lines, "", `${t.msg.total}: ${money(total)}`];
  if (c.name.trim()) parts.push(`${t.msg.name}: ${c.name.trim()}`);
  parts.push(`${t.msg.type}: ${t[c.type]}`);
  if (c.notes.trim()) parts.push(`${t.msg.notes}: ${c.notes.trim()}`);
  return parts.join("\n");
}

export function OrderTray() {
  const { t, lang, order, add, remove, clear, count, total, customer, setCustomer, trayOpen, setTrayOpen } = useApp();
  const close = () => setTrayOpen(false);
  return (
    <>
      {count > 0 && !trayOpen && (
        <div className="tray-bar">
          <button className="btn" id="tray-open" type="button" onClick={() => setTrayOpen(true)}>
            {t.orderBar(count, money(total))}
          </button>
        </div>
      )}
      <Sheet open={trayOpen} onClose={close} labelledBy="tray-title" className="tray">
        <div className="tray-inner">
          <header>
            <h3 className="disp" id="tray-title">{t.orderTitle}</h3>
            <button className="small-btn" type="button" onClick={close}>{t.close}</button>
          </header>
          <div className="lines">
            {count === 0 && <p className="muted">{t.emptyOrder}</p>}
            {Object.entries(order).map(([id, q]) => (
              <div className="line" key={id}>
                <span className="min0">{DISHES[id].name[lang]}</span>
                <div className="qty">
                  <button type="button" onClick={() => remove(id)} aria-label={`${t.decrease}: ${DISHES[id].name[lang]}`}>−</button>
                  <span>{q}</span>
                  <button type="button" onClick={() => add(id)} aria-label={`${t.increase}: ${DISHES[id].name[lang]}`}>+</button>
                </div>
                <span className="price">{money(DISHES[id].price * q)}</span>
              </div>
            ))}
          </div>
          <div className="total">
            <span>{t.total}</span>
            <span>{money(total)}</span>
          </div>
          <Field id="o-name" label={t.name}>
            <input id="o-name" autoComplete="name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
          </Field>
          <Field id="o-type" label={t.orderType}>
            <select id="o-type" value={customer.type} onChange={(e) => setCustomer({ ...customer, type: e.target.value as "pickup" | "delivery" })}>
              <option value="pickup">{t.pickup}</option>
              <option value="delivery">{t.delivery}</option>
            </select>
          </Field>
          <Field id="o-notes" label={t.orderNotes}>
            <input id="o-notes" value={customer.notes} onChange={(e) => setCustomer({ ...customer, notes: e.target.value })} />
          </Field>
          {count > 0 && (
            <a className="btn center" id="order-link" href={whatsappLink(orderMessage(t, lang, order, total, customer))} target="_blank" rel="noopener noreferrer">
              {t.sendOrder}
            </a>
          )}
          <p className="note">{t.orderNote}</p>
          {count > 0 && (
            <button type="button" className="small-btn" onClick={clear} style={{ justifySelf: "start" }}>{t.clearOrder}</button>
          )}
        </div>
      </Sheet>
    </>
  );
}

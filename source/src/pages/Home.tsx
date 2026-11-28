import { DISHES } from "../data/menu";
import { HOURS, RESTAURANT, SPECIALS } from "../data/restaurant";
import { DishCard, DishPhoto, useDishSheet } from "../components/Dish";
import { DemoTag, OpenBadge, Pattern } from "../components/ui";
import { Link } from "../lib/router";
import { useApp } from "../lib/store";
import { money, restaurantNow, whatsappLink } from "../lib/util";

export default function Home() {
  const { t, lang, add } = useApp();
  const openSheet = useDishSheet();
  const today = restaurantNow().day;
  const special = DISHES[SPECIALS[today]];
  // Show the week starting Monday.
  const week = [1, 2, 3, 4, 5, 6, 0];

  return (
    <>
      <div className="hero">
        <Pattern />
        <div className="wrap">
          <div className="hero-copy">
            <div className="eyebrow">{t.heroEyebrow}</div>
            <h1 className="disp">
              {t.heroTitleA}
              <em>{t.heroTitleEm}</em>
              {t.heroTitleB}
            </h1>
            <p className="lead">{t.heroLead}</p>
            <div className="cta-row">
              <Link className="btn" to="menu">{t.ctaMenu}</Link>
              <Link className="btn ghost" to="contact">{t.ctaBook}</Link>
            </div>
            <OpenBadge />
          </div>
          <div className="hero-plate" aria-hidden="true">
            <Pattern />
            <div className="big-ar">كنافة</div>
            <div className="cap">{t.photoSlot}</div>
          </div>
        </div>
      </div>

      {special && (
        <section className="tight">
          <div className="wrap">
            <div className="special">
              <button type="button" className="dish-open" onClick={() => openSheet(special.id)} aria-label={special.name[lang]}>
                <DishPhoto dish={special} />
              </button>
              <div className="special-text">
                <div className="eyebrow">{t.specialEyebrow} · {t.days[today]}</div>
                <h2 className="disp">{special.name[lang]}</h2>
                <p className="muted">{special.desc[lang]}</p>
                <div className="cta-row">
                  <span className="price big">{money(special.price)}</span>
                  <button type="button" className="btn" onClick={() => add(special.id)}>{t.specialAdd}</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section>
        <div className="wrap">
          <div className="trio">
            {t.trio.map((x) => (
              <article key={x.h}>
                <div className="eyebrow">{x.e}</div>
                <h3 className="disp">{x.h}</h3>
                <p>{x.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="no-top">
        <div className="wrap">
          <div className="sec-head">
            <div>
              <div className="eyebrow">{t.sweetsEyebrow}</div>
              <h2 className="disp">{t.sweetsTitle}</h2>
            </div>
            <Link className="btn ghost" to="menu">{t.sweetsAll}</Link>
          </div>
          <div className="sweets">
            {["knafeh", "baklava", "atayef", "maamoul"].map((id) => (
              <DishCard key={id} dish={DISHES[id]} />
            ))}
          </div>
        </div>
      </section>

      <section className="no-top">
        <div className="wrap hours">
          <div>
            <div className="eyebrow">{t.visitEyebrow}</div>
            <h2 className="disp h2">{t.visitTitle}</h2>
            <p className="muted">{t.visitText}</p>
            <div className="cta-row">
              <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">{t.waBtn}</a>
            </div>
          </div>
          <div className="cbox">
            <dl>
              {week.map((d) => {
                const h = HOURS[d];
                return (
                  <div key={d} className={`hrow${d === today ? " today" : ""}`}>
                    <dt>{t.days[d]}</dt>
                    <dd dir="ltr">{h ? `${h.open} – ${h.close}` : "—"}</dd>
                  </div>
                );
              })}
              <div className="hrow">
                <dt>{t.phone}</dt>
                <dd dir="ltr">{RESTAURANT.phoneDisplay}</dd>
              </div>
            </dl>
            {RESTAURANT.demoInfo && <p className="mt"><DemoTag>{t.demoHours}</DemoTag></p>}
          </div>
        </div>
      </section>
    </>
  );
}

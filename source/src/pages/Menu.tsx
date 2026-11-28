import { useEffect, useMemo, useState } from "react";
import { MENU, type Dish, type Tag } from "../data/menu";
import { DishCard, DrinkRow } from "../components/Dish";
import { DemoTag } from "../components/ui";
import { useApp } from "../lib/store";

const FILTERS: Tag[] = ["veg", "spicy", "nuts", "popular"];

/** Lower-case and strip Arabic diacritics so "كنافه" finds "كنافة". */
const norm = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[ً-ٰٟ]/g, "").replace(/ة/g, "ه").replace(/[أإآ]/g, "ا");

export default function Menu() {
  const { t, lang } = useApp();
  const [q, setQ] = useState("");
  const [tags, setTags] = useState<Tag[]>([]);
  const [active, setActive] = useState(MENU[0].id);

  const matches = (d: Dish) => {
    if (tags.some((tag) => tag !== "nuts" && !d.tags?.includes(tag))) return false;
    // "Contains nuts" as a filter means: show only dishes WITHOUT nuts is confusing, so it shows dishes with nuts.
    if (tags.includes("nuts") && !d.tags?.includes("nuts")) return false;
    if (!q.trim()) return true;
    const hay = norm([d.name.en, d.name.ar, d.desc.en, d.desc.ar].join(" "));
    return norm(q).split(/\s+/).every((w) => hay.includes(w));
  };

  const cats = useMemo(
    () => MENU.map((c) => ({ ...c, dishes: c.dishes.filter(matches) })).filter((c) => c.dishes.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, tags],
  );
  const total = cats.reduce((a, c) => a + c.dishes.length, 0);
  const filtering = q.trim() !== "" || tags.length > 0;

  // Highlight the tab of the section in view.
  useEffect(() => {
    const els = cats.map((c) => document.getElementById(`cat-${c.id}`)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace("cat-", ""));
      },
      { rootMargin: "-120px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [cats]);

  const jump = (id: string) => {
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(`cat-${id}`)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section>
      <div className="wrap">
        <div className="sec-head">
          <div>
            <div className="eyebrow">{t.menuEyebrow}</div>
            <h2 className="disp">{t.menuTitle}</h2>
          </div>
          <DemoTag>{t.demoMenu}</DemoTag>
        </div>

        <div className="menu-tools">
          <div className="field search">
            <label htmlFor="menu-search" className="sr-only">{t.search}</label>
            <input id="menu-search" type="search" value={q} placeholder={t.searchPh} onChange={(e) => setQ(e.target.value)} aria-label={t.search} />
          </div>
          <div className="chips" role="group" aria-label={t.filters}>
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                className={`chip tag-${f}`}
                aria-pressed={tags.includes(f)}
                onClick={() => setTags((cur) => (cur.includes(f) ? cur.filter((x) => x !== f) : [...cur, f]))}
              >
                {t.tags[f]}
              </button>
            ))}
          </div>
        </div>

        <div className="tabs-bar">
          <div className="tabs" role="toolbar" aria-label={t.menuEyebrow}>
            {cats.map((c) => (
              <button key={c.id} type="button" aria-pressed={active === c.id} onClick={() => jump(c.id)}>
                {c.name[lang]}
              </button>
            ))}
          </div>
          {filtering && <span className="muted small" aria-live="polite">{t.results(total)}</span>}
        </div>

        {total === 0 && (
          <div className="empty">
            <p>{t.noResults}</p>
            <button type="button" className="btn ghost" onClick={() => { setQ(""); setTags([]); }}>{t.clearFilters}</button>
          </div>
        )}

        {cats.map((c) => (
          <div className="cat" id={`cat-${c.id}`} key={c.id}>
            <h2 className="disp">{c.name[lang]}</h2>
            <p className="muted">{c.note[lang]}</p>
            {c.compact ? (
              <div className="drinks">{c.dishes.map((d) => <DrinkRow key={d.id} dish={d} />)}</div>
            ) : (
              <div className="grid">{c.dishes.map((d) => <DishCard key={d.id} dish={d} />)}</div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

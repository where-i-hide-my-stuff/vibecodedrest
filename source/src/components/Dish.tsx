import { createContext, useContext, useState, type ReactNode } from "react";
import { DISHES, type Dish, type Tag } from "../data/menu";
import { useApp } from "../lib/store";
import { money } from "../lib/util";
import { Pattern, Sheet } from "./ui";

export function Tags({ tags }: { tags?: Tag[] }) {
  const { t } = useApp();
  if (!tags?.length) return null;
  return (
    <ul className="tags" aria-label={t.filters}>
      {tags.map((tag) => (
        <li key={tag} className={`tag tag-${tag}`}>
          {t.tags[tag]}
        </li>
      ))}
    </ul>
  );
}

export function DishPhoto({ dish, big }: { dish: Dish; big?: boolean }) {
  const { lang } = useApp();
  return (
    <div className={`ph${big ? " big" : ""}`}>
      {dish.img ? (
        <img src={assetUrl(dish.img)} alt={dish.name[lang]} loading="lazy" />
      ) : (
        <>
          <Pattern />
          <span aria-hidden="true">{dish.name.ar}</span>
        </>
      )}
    </div>
  );
}

/* ---------- detail sheet ---------- */

/** "/photos/x.jpg" -> works under a sub-path like /vibecodedrest/ too. */
const assetUrl = (p: string) => (p.startsWith("/") ? import.meta.env.BASE_URL + p.slice(1) : p);

const SheetCtx = createContext<(id: string) => void>(() => {});
export const useDishSheet = () => useContext(SheetCtx);

export function DishSheetProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null);
  return (
    <SheetCtx.Provider value={setId}>
      {children}
      <Sheet open={id !== null} onClose={() => setId(null)} labelledBy="dish-title" className="dish-sheet">
        {id && <DishDetail dish={DISHES[id]} onDone={() => setId(null)} />}
      </Sheet>
    </SheetCtx.Provider>
  );
}

function DishDetail({ dish, onDone }: { dish: Dish; onDone: () => void }) {
  const { lang, t, add } = useApp();
  const [qty, setQty] = useState(1);
  const other = lang === "ar" ? "en" : "ar";
  return (
    <div className="sheet-body">
      <DishPhoto dish={dish} big />
      <div className="sheet-text">
        <h3 id="dish-title" className="disp">{dish.name[lang]}</h3>
        <div className="alt" dir={other === "ar" ? "rtl" : "ltr"}>{dish.name[other]}</div>
        <p>{dish.desc[lang]}</p>
        <Tags tags={dish.tags} />
        <div className="sheet-actions">
          <div className="qty" role="group" aria-label={t.qty}>
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label={t.decrease}>−</button>
            <output aria-live="polite">{qty}</output>
            <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label={t.increase}>+</button>
          </div>
          <button
            type="button"
            className="btn grow"
            onClick={() => {
              add(dish.id, qty);
              onDone();
            }}
          >
            {t.addToOrder(qty, money(dish.price * qty))}
          </button>
        </div>
        <button type="button" className="small-btn sheet-close" onClick={onDone}>{t.close}</button>
      </div>
    </div>
  );
}

/* ---------- card + compact row ---------- */

export function AddButton({ dish, compact }: { dish: Dish; compact?: boolean }) {
  const { t, order, add } = useApp();
  const q = order[dish.id];
  return (
    <button
      type="button"
      className={`add${q ? " added" : ""}`}
      onClick={() => add(dish.id)}
      aria-label={compact ? `${t.add}: ${dish.name.en}` : undefined}
    >
      {compact ? (q ? `+${q}` : "+") : q ? t.inOrder(q) : t.add}
    </button>
  );
}

export function DishCard({ dish }: { dish: Dish }) {
  const { lang } = useApp();
  const open = useDishSheet();
  const other = lang === "ar" ? "en" : "ar";
  return (
    <article className="dish">
      <button type="button" className="dish-open" onClick={() => open(dish.id)} aria-label={`${dish.name[lang]} — details`}>
        <DishPhoto dish={dish} />
      </button>
      <div className="body">
        <h3>
          <button type="button" className="link-btn" onClick={() => open(dish.id)}>{dish.name[lang]}</button>
        </h3>
        <div className="alt" dir={other === "ar" ? "rtl" : "ltr"}>{dish.name[other]}</div>
        <p>{dish.desc[lang]}</p>
        <Tags tags={dish.tags} />
        <div className="foot">
          <span className="price">{money(dish.price)}</span>
          <AddButton dish={dish} />
        </div>
      </div>
    </article>
  );
}

export function DrinkRow({ dish }: { dish: Dish }) {
  const { lang } = useApp();
  return (
    <div className="drink">
      <div className="min0">
        <b>{dish.name[lang]}</b>
        <small>{dish.desc[lang]}</small>
      </div>
      <span className="price">{money(dish.price)}</span>
      <AddButton dish={dish} compact />
    </div>
  );
}

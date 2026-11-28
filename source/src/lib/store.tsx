import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { STRINGS, type Lang, type Strings } from "../i18n/strings";
import { DISHES } from "../data/menu";
import { storage } from "./util";

export const LOOKS = [
  { id: "kohli", name: { en: "Kohli & Beige", ar: "كحلي وبيج" }, desc: { en: "Beige, navy and orange — the house style", ar: "بيج وكحلي وبرتقالي — ستايل المطعم" }, bg: "#1b2a47", fg: "#e8793a" },
  { id: "zaatar", name: { en: "Zaatar", ar: "زعتر" }, desc: { en: "Sage, olive green and sumac red", ar: "أخضر فاتح، زيتي وأحمر سمّاق" }, bg: "#3b4a26", fg: "#c0392b" },
  { id: "rosewater", name: { en: "Rosewater", ar: "ماء الورد" }, desc: { en: "Blush pink, plum and pistachio", ar: "وردي، بنفسجي غامق وفستقي" }, bg: "#4a2340", fg: "#8db04a" },
  { id: "saffron", name: { en: "Saffron", ar: "زعفران" }, desc: { en: "Warm cream, charcoal and saffron", ar: "كريمي دافي، فحمي وزعفراني" }, bg: "#222120", fg: "#e3a21a" },
  { id: "tile", name: { en: "Damascus Tile", ar: "بلاط شامي" }, desc: { en: "Pale aqua, deep teal and coral", ar: "تركوازي فاتح، أزرق بترولي ومرجاني" }, bg: "#0f4c5c", fg: "#ef6f51" },
  { id: "layali", name: { en: "Layali", ar: "ليالي" }, desc: { en: "Night blue and brass, calm and classic", ar: "أزرق ليلي ونحاسي، هادئ وكلاسيكي" }, bg: "#12161f", fg: "#d4a24c" },
  { id: "pistachio", name: { en: "Pistachio & Rose", ar: "فستق وورد" }, desc: { en: "Bright and friendly, for families", ar: "مشرق وودود، للعائلات" }, bg: "#f2f5ea", fg: "#3d7a37" },
  { id: "sumac", name: { en: "Sumac", ar: "سمّاق" }, desc: { en: "Clean and modern, white and red", ar: "عصري وبسيط، أبيض وأحمر" }, bg: "#ffffff", fg: "#a3242f" },
  { id: "cedar", name: { en: "Cedar", ar: "أرز" }, desc: { en: "Deep green and gold, Lebanese", ar: "أخضر غامق وذهبي، لبناني" }, bg: "#0f2a22", fg: "#e7c873" },
] as const;
export type LookId = (typeof LOOKS)[number]["id"];

export type OrderType = "pickup" | "delivery";
export interface Customer {
  name: string;
  type: OrderType;
  notes: string;
}

interface AppState {
  lang: Lang;
  t: Strings;
  setLang: (l: Lang) => void;
  look: LookId;
  setLook: (l: LookId) => void;
  order: Record<string, number>;
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  count: number;
  total: number;
  customer: Customer;
  setCustomer: (c: Customer) => void;
  trayOpen: boolean;
  setTrayOpen: (open: boolean) => void;
}

const Ctx = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (storage.get<string>("et-lang", "en") === "ar" ? "ar" : "en"));
  const [look, setLook] = useState<LookId>(() => {
    const saved = storage.get<string>("et-look2", "kohli");
    return (LOOKS.some((l) => l.id === saved) ? saved : "kohli") as LookId;
  });
  const [order, setOrder] = useState<Record<string, number>>(() => {
    const saved = storage.get<Record<string, number>>("et-order", {});
    // Drop dishes that no longer exist in the menu.
    return Object.fromEntries(Object.entries(saved).filter(([id, q]) => DISHES[id] && q > 0));
  });
  const [customer, setCustomer] = useState<Customer>(() =>
    storage.get<Customer>("et-customer", { name: "", type: "pickup", notes: "" }),
  );
  const [trayOpen, setTrayOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    storage.set("et-lang", lang);
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.look = look;
    const meta = document.querySelector('meta[name="theme-color"]');
    meta?.setAttribute("content", LOOKS.find((l) => l.id === look)!.bg);
    storage.set("et-look2", look);
  }, [look]);

  useEffect(() => storage.set("et-order", order), [order]);
  useEffect(() => storage.set("et-customer", customer), [customer]);

  const value = useMemo<AppState>(() => {
    const entries = Object.entries(order);
    return {
      lang,
      t: STRINGS[lang],
      setLang,
      look,
      setLook,
      order,
      add: (id, qty = 1) => setOrder((o) => ({ ...o, [id]: (o[id] ?? 0) + qty })),
      remove: (id) =>
        setOrder((o) => {
          const next = { ...o, [id]: (o[id] ?? 0) - 1 };
          if (next[id] <= 0) delete next[id];
          return next;
        }),
      clear: () => setOrder({}),
      count: entries.reduce((a, [, q]) => a + q, 0),
      total: entries.reduce((a, [id, q]) => a + DISHES[id].price * q, 0),
      customer,
      setCustomer,
      trayOpen,
      setTrayOpen,
    };
  }, [lang, look, order, customer, trayOpen]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useApp must be used inside AppProvider");
  return v;
}

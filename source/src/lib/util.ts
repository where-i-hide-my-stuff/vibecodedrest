import { RESTAURANT, HOURS } from "../data/restaurant";

/** localStorage that never throws (private windows, blocked storage). */
export const storage = {
  get<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? fallback : (JSON.parse(raw) as T);
    } catch {
      return fallback;
    }
  },
  set(key: string, value: unknown): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: keep working without it */
    }
  },
};

export function money(value: number): string {
  const rounded = Math.round(value * 100) / 100;
  return "$" + (Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2));
}

/** wa.me link with a URL-encoded message. Opening it does not send anything. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${RESTAURANT.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** Current weekday and minutes since midnight in the restaurant's time zone. */
export function restaurantNow(date = new Date()): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: RESTAURANT.timeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type OpenState = { open: true; until: string } | { open: false; from: string; fromDay: number };

/** Works out whether the restaurant is open, handling closing times after midnight. */
export function openState(date = new Date()): OpenState {
  const { day, minutes } = restaurantNow(date);
  const yesterday = HOURS[(day + 6) % 7];
  if (yesterday && toMinutes(yesterday.close) < toMinutes(yesterday.open) && minutes < toMinutes(yesterday.close)) {
    return { open: true, until: yesterday.close };
  }
  const today = HOURS[day];
  if (today) {
    const o = toMinutes(today.open);
    const c = toMinutes(today.close);
    const overnight = c < o;
    if (minutes >= o && (overnight || minutes < c)) return { open: true, until: today.close };
    if (minutes < o) return { open: false, from: today.open, fromDay: day };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = HOURS[d];
    if (h) return { open: false, from: h.open, fromDay: d };
  }
  return { open: false, from: "", fromDay: day };
}

export function todayISO(): string {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}

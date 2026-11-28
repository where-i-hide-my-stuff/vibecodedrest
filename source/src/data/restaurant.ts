// Everything about the restaurant itself lives here. Change these values, not the components.

export const RESTAURANT = {
  /** WhatsApp number: country code + number, digits only. */
  whatsapp: "96170769793",
  phoneDisplay: "+961 70 769 793",
  phoneTel: "+96170769793",
  email: "abedsaeed17@gmail.com",
  timeZone: "Asia/Beirut",
  currency: "USD",
  /** Set to false once the real hours / address / story replace the demo ones. */
  demoInfo: true,
} as const;

/**
 * Opening hours per weekday (0 = Sunday). Times are "HH:MM" in the restaurant's time zone.
 * A closing time earlier than the opening time means "after midnight".
 */
export const HOURS: Record<number, { open: string; close: string } | null> = {
  0: { open: "12:00", close: "00:30" },
  1: { open: "12:00", close: "23:00" },
  2: { open: "12:00", close: "23:00" },
  3: { open: "12:00", close: "23:00" },
  4: { open: "12:00", close: "23:00" },
  5: { open: "12:00", close: "00:30" },
  6: { open: "12:00", close: "00:30" },
};

/** Dish id served as the special on each weekday (0 = Sunday). */
export const SPECIALS: Record<number, string> = {
  0: "mixed",
  1: "warak",
  2: "kibbeh",
  3: "shawarma",
  4: "mloukhieh",
  5: "mixed",
  6: "knafeh",
};

# Enjoy Time — restaurant website (React + TypeScript)

Bilingual (Arabic RTL / English) restaurant site with four switchable styles, a searchable menu,
WhatsApp ordering, table booking and catering requests. No backend: orders and bookings open
WhatsApp with a pre-written message, and nothing is sent until the customer presses send.

## Run it
```bash
npm install
npm run dev            # local dev server
npm run build          # production site in dist/
npm run build:preview  # one self-contained HTML file in dist-preview/
```

## Where to change things
| What | File |
|---|---|
| Phone, WhatsApp, email, opening hours, daily specials | `src/data/restaurant.ts` |
| Dishes, prices, tags (vegetarian / spicy / nuts / popular), photos | `src/data/menu.ts` |
| Catering trays and prices | `src/pages/Catering.tsx` (`TRAYS`) |
| All Arabic and English text | `src/i18n/strings.ts` |
| The four styles (colours, fonts, corners) | `src/styles.css` (`:root[data-look=…]`) |
| Google structured data (hours, address) | `index.html` |

Photos: put files in `public/photos/` and set `img: "/photos/hummus.jpg"` on a dish.

When the real hours, address and story are in, set `demoInfo: false` in `src/data/restaurant.ts`
to hide the "demo" labels.

## Features
- Arabic / English with right-to-left layout; choice is remembered
- Style switcher: Layali, Pistachio & Rose, Sumac, Cedar
- Menu search (understands Arabic spelling variants), filters, sticky section tabs
- Dish detail sheet with quantity
- Order tray saved in the browser, pickup or delivery, sent on WhatsApp
- Live "Open now / Closed" badge in Lebanon's time zone; today's special by weekday
- Table booking and catering request forms with validation, sent on WhatsApp
- FAQ with structured data; Restaurant schema; sitemap, robots.txt, llms.txt
- 404 page, keyboard and screen-reader friendly, reduced-motion support

## Deploy
Works on Netlify (`public/_redirects` included), Vercel (`vercel.json` included) or any static host
that serves `index.html` for unknown paths. Before going live: replace `YOUR-DOMAIN` in
`public/robots.txt` and `public/sitemap.xml`, then submit the sitemap in Google Search Console.

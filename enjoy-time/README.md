# Enjoy Time — restaurant website

One-file static site (`index.html`): Arabic/English with RTL, four switchable styles
(Layali, Pistachio & Rose, Sumac, Cedar), demo menu, WhatsApp ordering and table booking.

## Preview locally
Open `index.html` in a browser. No build step.

## Change things
All in the `<script>` near the bottom of `index.html`:
- **Phone / WhatsApp:** `const PHONE="96170769793"` (country code, no `+`). Also update the
  visible number and email in the HTML (search for `70 769 793` and `abedsaeed17`).
- **Menu:** the `MENU` list. Each dish is
  `[id, "English name", "Arabic name", "English description", "Arabic description", price]`.
  Add a photo by putting a 7th value: `"photos/hummus.jpg"`.
- **Texts:** the `T` object (`en` and `ar`).
- **Styles:** the `:root[data-look=...]` blocks in `<style>`.

## Before going live
- Replace demo dishes, prices, opening hours, address and the About story (marked "demo" on the page).
- Add real food photos.
- Then: hosting (Netlify / Vercel / GitHub Pages), domain, sitemap + Google Search Console.

Ordering and booking open WhatsApp with a pre-written message. Nothing is sent until the
customer presses send in WhatsApp; there is no payment or backend.

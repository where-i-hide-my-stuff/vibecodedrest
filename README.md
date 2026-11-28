# Enjoy Time — restaurant website

Live site: https://where-i-hide-my-stuff.github.io/vibecodedrest/

- The files at the top level (`index.html`, `assets/`, `404.html`, `sitemap.xml`, …) are the **built website** that GitHub Pages serves.
- `source/` is the **React + TypeScript source code**. See `source/README.md` for where to change the menu, prices, phone number and texts.

## Updating the live site
```bash
cd source
npm install
npm run build:gh
```
Then copy everything inside `source/dist/` to the top level of this repo (replacing the old files), commit and push.

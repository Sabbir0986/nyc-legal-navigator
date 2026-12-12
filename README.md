# NYC Legal Navigator

A directory of free and low-cost legal help clinics in New York City. Visitors search by keyword, filter by kind of help and borough, and get directions or open each clinic's website. The website interface and help categories are available in English, Español, 中文, Русский, العربية (right-to-left), Kreyòl ayisyen. The languages each clinic offers for its services vary, and the site does not guarantee language support. Light and dark mode follow the visitor's system setting.

This site is a directory and is not legal advice.

## Project layout

```
index.html              Homepage: search, filters, clinic directory
about.html              About page, with the founder section
css/style.css           All styling (light and dark themes, header, nav, footer, About page)
js/data.js              Data: search keywords (TAGS), clinic listings (C), translations (L)
js/app.js               Search, filters, language switching, rendering
images/logo.svg         Logo (royal blue and light gray: scales of justice over the NYC skyline)
images/logo.png         Logo, 512x512 PNG
favicon.svg             Browser tab icon (modern browsers)
favicon.ico             Browser tab icon (16, 32, 48 px)
favicon-16x16.png       Browser tab icon
favicon-32x32.png       Browser tab icon
apple-touch-icon.png    Home-screen icon (180x180)
CNAME                   Custom domain for GitHub Pages: nyclegalnavigator.com
.nojekyll               Tells GitHub Pages to serve files as-is
```

There is no build step, framework, package install or external service. Fonts are system fonts. Directions use Google Maps links. The About page is in English; the homepage navigation labels follow the selected language.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000
```

then visit http://localhost:8000.

## Edit the content

- Add or change a clinic: edit the `C` list in `js/data.js` (`n` name, `a` address or `""` to hide, `b` borough, `t` tags, `w` website). Boroughs shown in the filter are listed in `chips()` in `js/app.js`.
- Add a kind of help: add a key to `TAGS` and a label under `tags` in every language in `L`.
- Add a language: add a new entry to `L` (set `rtl:1` for right-to-left).
- Please confirm clinic names, addresses and websites before publishing; they were not independently verified.

## Deploy with GitHub Pages and the custom domain

1. Replace the files in your repository with the contents of this folder (keep everything at the repository root, including `CNAME`) and commit to `main`.
2. Repository **Settings → Pages**: Source is **Deploy from a branch**, branch `main`, folder `/ (root)`. The custom domain should read `nyclegalnavigator.com`.
3. DNS stays as you already set it up. Keep **Enforce HTTPS** ticked.
4. After GitHub finishes deploying (usually a minute or two), hard-refresh. Browsers cache favicons for a long time, so the new tab icon can take a while to appear.

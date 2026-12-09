# NYC Legal Navigator

A multilingual directory of free and low-cost legal help clinics in New York City. Visitors search by keyword, filter by kind of help and borough, and get directions or open each clinic's website. Languages: English, Español, 中文, Русский, العربية (right-to-left), Kreyòl ayisyen. Light and dark mode follow the visitor's system setting.

This site is a directory and is not legal advice.

## Project layout

```
index.html        Page structure
css/style.css     All styling (light and dark themes)
js/data.js        Data: search keywords (TAGS), clinic listings (C), translations (L)
js/app.js         Search, filters, language switching, rendering
.nojekyll         Tells GitHub Pages to serve files as-is
CNAME.example     Template for your custom domain
```

There is no build step, framework, package install or external service. There are no image or font files: the design uses system fonts and emoji. Directions use Google Maps links.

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

## Deploy with GitHub Pages and a custom domain

1. Create a GitHub repository and push these files to the `main` branch (files at the repository root).
2. Repository **Settings → Pages**: set Source to **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
3. Rename `CNAME.example` to `CNAME` and put your domain on one line (for example `www.yourdomain.org`). Commit it. Or set the domain under Settings → Pages → Custom domain.
4. At your DNS provider:
   - Subdomain (`www`): add a **CNAME** record pointing to `<your-username>.github.io`.
   - Apex domain (`yourdomain.org`): add **A** records for `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (check GitHub's current list in their docs).
5. Wait for DNS to update, then tick **Enforce HTTPS** in Settings → Pages.

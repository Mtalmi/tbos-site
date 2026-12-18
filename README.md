# tbos.pro

Static homepage, no build step. Open `index.html` through any static server.

- `index.html`: markup and styles (shared by every sector). Motion tokens are at the top of the CSS.
- `js/boot.js`: one line, runs before paint so reveal animations never hide content without JS.
- `js/home.js`: motion and wiring (shared). App links and the sales phone number are set at the top (`APP`, `PHONE`).
- `sectors/<id>.js`: everything sector-specific (SEO, hero video and copy, status steps, tour chapters, "Demandez à TBOS" demo, FAQ).
- `media/`: hero videos (portrait for phones, 720p, 1080p), posters and chapter photos in WebP (640 and 1024 wide).
- `fonts/`: self-hosted Archivo and IBM Plex (no Google calls, SIL OFL).
- `_redirects` (/legal/* to the app), `_headers`, `robots.txt`, `sitemap.xml`, `404.html`, legal pages: Cloudflare Pages launch files.

The edition is chosen by `?secteur=<id>`, then `<html data-sector="...">`, then `beton`.
To add a sector: copy `sectors/beton.js`, change its content and media, and add a `<script>` tag for it in `index.html`.

After editing the default sector file, run `python3 tools/prerender.py` so its content is also written into `index.html`
(for search engines, link previews and visitors without JS). The script replaces only the `<!--pre:...-->` blocks.

The hero video is muted, looping, inline autoplay with no click. It loads after the page, picked for the screen,
and is skipped for reduced motion, data saver and slow connections; the first-frame poster shows instead.

## Languages

The page exists in French (`/`), English (`/en/`) and Arabic (`/ar/`, right to left). French is the source.

- Fixed page copy: `tools/i18n_strings.py` (French, English, Arabic per row).
- Sector copy: `sectors/beton.js` (French), `sectors/beton.en.js`, `sectors/beton.ar.js`.
- Interface strings in code (Pause, form messages): the `UI` table at the top of `js/home.js`.

After any change to `index.html` or a sector file, rebuild all three pages:

    python3 tools/prerender.py && python3 tools/build_i18n.py

The build fails if a French string in `tools/i18n_strings.py` is no longer in `index.html`, so a copy edit in French also needs its row updated.


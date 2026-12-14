# tbos.pro

Static homepage, no build step. Open `index.html` through any static server.

- `index.html`: markup and styles (shared by every sector).
- `js/home.js`: motion and wiring (shared). App links (`/demo`, `/auth`, `/signup`) are set in `LINKS` at the top.
- `sectors/<id>.js`: everything sector-specific (SEO, hero video and copy, status steps, tour chapters, "Demandez à TBOS" demo, FAQ).
- `media/`: hero video, poster and chapter photos.

The edition is chosen by `?secteur=<id>`, then `<html data-sector="...">`, then `beton`.
To add a sector: copy `sectors/beton.js`, change its content and media, and add a `<script>` tag for it in `index.html`.

The hero video file is `media/UGCTBOS_site.mp4`: muted, looping, inline autoplay with no click. It is not loaded when the visitor prefers reduced motion or has data saver on; the poster shows instead.

"""Builds the English and Arabic homepages (en/index.html, ar/index.html) from the French index.html.
Run after any change to index.html or the sector files:
    python3 tools/prerender.py && python3 tools/build_i18n.py
- Fixed page copy is translated from tools/i18n_strings.py (exact strings; the build fails if one is missing).
- Sector copy (hero card, tour, Ask demo, FAQ) comes from sectors/beton.<lang>.js and is prerendered
  into the page by tools/prerender.py, like the French page.
- Arabic pages get dir="rtl", the Arabic font and the right-to-left layout fixes below."""
import pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'tools'))
from i18n_strings import ROWS

LANGS = {
  'en': dict(col=1, locale='en_US', name='English', title_alt=None),
  'ar': dict(col=2, locale='ar_MA', name='العربية', title_alt=None),
}

AR_CSS = r'''
/* ---------- Arabic: font and right-to-left layout ---------- */
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:400;font-display:swap;src:url(/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:500;font-display:swap;src:url(/fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
@font-face{font-family:'IBM Plex Sans Arabic';font-weight:700;font-display:swap;src:url(/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2) format("woff2");unicode-range:U+0600-06FF,U+0750-077F,U+FB50-FDFF,U+FE70-FEFF,U+200C-200F}
:root{--disp:'IBM Plex Sans Arabic','Archivo',system-ui,sans-serif;--body:'IBM Plex Sans Arabic','IBM Plex Sans',system-ui,sans-serif;--mono:'IBM Plex Mono','IBM Plex Sans Arabic',ui-monospace,monospace}
[dir=rtl] *{letter-spacing:0!important}
[dir=rtl] .st{padding:11px 40px 11px 12px}
[dir=rtl] body{line-height:1.7}
[dir=rtl] .h1,[dir=rtl] .h2,[dir=rtl] h3{letter-spacing:0;line-height:1.35}
[dir=rtl] .h1 .w,[dir=rtl] .h2 .w{padding-bottom:.08em}
[dir=rtl] .eye,[dir=rtl] .kick,[dir=rtl] .n{letter-spacing:0}
[dir=rtl] .skip{left:auto;right:12px}
[dir=rtl] .links{margin-left:0;margin-right:12px}
[dir=rtl] .links a:after,[dir=rtl] .spb i,[dir=rtl] .prog i,[dir=rtl] .js .eye.rv:before,[dir=rtl] .row .fi,[dir=rtl] .rail button i:after,[dir=rtl] .s3:not(:last-child):before{transform-origin:right}
[dir=rtl] .spb i,[dir=rtl] .prog i,[dir=rtl] .row .fi{background-image:linear-gradient(270deg,#B8851A,var(--au2))}
[dir=rtl] .arr{display:inline-block;transform:scaleX(-1)}
[dir=rtl] .btn:hover .arr{transform:scaleX(-1) translateX(4px)}
[dir=rtl] .st:before{left:auto;right:12px}
[dir=rtl] .st:after{left:auto;right:18px}
[dir=rtl] .snd{right:auto;left:max(24px,calc((100vw - 1240px)/2 + 24px))}
[dir=rtl] .trust .t{border-left:0;border-right:1px solid var(--ln)}
[dir=rtl] .trust .t:first-child{border-right:0;padding-left:22px;padding-right:0}
[dir=rtl] .qs button:before{left:auto;right:0}
[dir=rtl] .qs button:hover{transform:translateX(-3px)}
[dir=rtl] .caret{margin-left:0;margin-right:2px}
[dir=rtl] .think{left:auto;right:4px}
[dir=rtl] .row .v,[dir=rtl] .plan .pr{text-align:left}
[dir=rtl] .chrome .tn{margin-left:0;margin-right:auto}
[dir=rtl] .side{left:auto;right:0;border-right:0;border-left:1px solid var(--ln)}
[dir=rtl] .pin .screen>.pane{left:0;right:52px}
[dir=rtl] .s3:not(:last-child):before{right:auto;left:-21px}
[dir=rtl] .form{text-align:right}
[dir=rtl] .m,[dir=rtl] .nw,[dir=rtl] a.tel,[dir=rtl] input[type=tel]{direction:ltr;unicode-bidi:isolate}
@keyframes rowin{from{opacity:0;transform:translateX(10px)}}
@media(max-width:980px){[dir=rtl] .snd{left:16px;right:auto}}
@media(max-width:900px){[dir=rtl] .trust .t,[dir=rtl] .trust .t:first-child{border-right:0;padding:20px 0}}
'''

def absolutize(h):
    # assets are relative in the French page; subpages live one folder down
    h = re.sub(r'(\s(?:src|href|content|srcset|imagesrcset)=")((?:media|js|sectors|fonts)/)', r'\1/\2', h)
    h = re.sub(r'(,\s*)((?:media)/[^\s,"]+)', r'\1/\2', h)            # later srcset entries
    h = re.sub(r'url\((fonts/)', r'url(/\1', h)
    h = h.replace('href="favicon', 'href="/favicon')
    return h

def build(lang, cfg):
    fr = (ROOT / 'index.html').read_text()
    col = cfg['col']
    # translate fixed copy outside the prerendered blocks, longest strings first
    parts = re.split(r'(<!--pre:\w+-->.*?<!--/pre:\w+-->)', fr, flags=re.S)
    rows = sorted(ROWS, key=lambda r: -len(r[0]))
    # French typography puts narrow no-break spaces before : ; ? ! and inside « »: match any space there
    pat = lambda t: re.compile(re.escape(t).replace(r'\ ', '[ \u202f\u00a0]'))
    pats = [(pat(r[0]), r[col]) for r in rows]
    missing = [r[0] for (rx, _), r in zip(pats, rows) if not any(rx.search(p) for p in parts[::2]) and not rx.search(fr)]
    if missing: sys.exit('strings not found in index.html:\n  ' + '\n  '.join(missing))
    for i in range(0, len(parts), 2):
        for rx, t in pats: parts[i] = rx.sub(lambda m: t, parts[i])
    h = ''.join(parts)
    for rx, t in pats:   # attributes on the prerendered blocks' own wrappers
        if rx.pattern.startswith('aria\\-label'): h = rx.sub(lambda m: t, h)
    url = f'https://tbos.pro/{lang}/'
    dirattr = ' dir="rtl"' if lang == 'ar' else ''
    h = re.sub(r'<html lang="fr"([^>]*?) data-pre="[^"]*"', lambda m: f'<html lang="{lang}"{dirattr}{m.group(1)}', h, count=1)
    h = h.replace('<link rel="canonical" href="https://tbos.pro/">', f'<link rel="canonical" href="{url}">')
    h = h.replace('<meta property="og:url" content="https://tbos.pro/">', f'<meta property="og:url" content="{url}">')
    h = h.replace('<meta property="og:locale" content="fr_MA">', f'<meta property="og:locale" content="{cfg["locale"]}">')
    h = h.replace('"inLanguage":"fr"', f'"inLanguage":"{lang}"')
    h = h.replace('"url":"https://tbos.pro/","name":"TBOS","inLanguage"', f'"url":"{url}","name":"TBOS","inLanguage"')
    h = h.replace('<script src="sectors/beton.js" defer></script>', f'<script src="/sectors/beton.{lang}.js" defer></script>')
    h = h.replace('aria-current="page">FR</a>', '>FR</a>').replace(f'hreflang="{lang}" lang="{lang}">', f'hreflang="{lang}" lang="{lang}" aria-current="page">')
    h = absolutize(h)
    if lang == 'ar':
        h = h.replace('</style>', AR_CSS + '</style>', 1)
        h = h.replace('<link rel="preload" as="font" type="font/woff2" href="/fonts/archivo-latin-800-normal.woff2" crossorigin>',
                      '<link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2" crossorigin>')
        h = h.replace('<link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-sans-latin-400-normal.woff2" crossorigin>',
                      '<link rel="preload" as="font" type="font/woff2" href="/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2" crossorigin>')
        h = re.sub(r'(\d) (\d{3}) (درهم)', '\\1\u202f\\2 \\3', h)
        h = h.replace('aria-pressed="false">Pause</button>', 'aria-pressed="false">إيقاف</button>')
        h = h.replace('<div style="text-align:right;color:#565B63">', '<div style="text-align:left;color:#565B63">')
    out = ROOT / lang / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(h)
    # put the sector copy for this language into the page
    subprocess.run([sys.executable, str(ROOT / 'tools' / 'prerender.py'), f'{lang}/index.html'], check=True)
    left = re.findall(r'[A-Za-zÀ-ÿ\']*[éèêàùçâôî][A-Za-zÀ-ÿ\']*', re.sub(r'<style>.*?</style>|<script.*?</script>', '', out.read_text(), flags=re.S))
    left = sorted(set(w for w in left if w not in {'Bêta', 'béton', 'Pré'}))
    print(lang, 'written; French-looking words left:', left or 'none')

for lang, cfg in LANGS.items(): build(lang, cfg)

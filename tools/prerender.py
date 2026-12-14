"""Writes the default sector's content (sectors/<id>.js) into index.html, so crawlers, link previews
and visitors without JS see the real page. Run after editing a sector file:
    python3 tools/prerender.py            (needs: pip install playwright && playwright install chromium)
Only the blocks between <!--pre:NAME--> and <!--/pre:NAME--> are replaced. home.js then skips
rebuilding them when <html data-pre> matches the sector in use."""
import asyncio, http.server, threading, functools, re, pathlib, sys
PAGE = sys.argv[1] if len(sys.argv) > 1 else 'index.html'   # e.g. en/index.html
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
BLOCKS = ['steps', 'qs', 'chaps', 'rail', 'screen', 'faq']
def serve():
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT))
    h.log_message = lambda *a: None
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv
async def main():
    srv = serve(); port = srv.server_address[1]
    async with async_playwright() as p:
        b = await p.chromium.launch(); pg = await b.new_page()
        await pg.goto(f'http://127.0.0.1:{port}/{PAGE}?prerender=1')
        await pg.wait_for_function('window.__TBOS_PRE === true')
        sector = await pg.evaluate('document.documentElement.dataset.sector')
        out = {k: await pg.evaluate(f'(()=>{{const e=document.getElementById("{k}");return e?e.outerHTML:""}})()') for k in BLOCKS}
        await b.close()
    srv.shutdown()
    html = (ROOT / PAGE).read_text()
    for k, v in out.items():
        html, n = re.subn(rf'<!--pre:{k}-->.*?<!--/pre:{k}-->', lambda m: f'<!--pre:{k}-->{v}<!--/pre:{k}-->', html, flags=re.S)
        if n != 1: sys.exit(f'marker for {k} not found')
    html = re.sub(r'<html ([^>]*?)data-sector="[^"]*"( data-pre="[^"]*")?>', lambda m: f'<html {m.group(1)}data-sector="{sector}" data-pre="{sector}">', html, count=1)
    (ROOT / PAGE).write_text(html)
    print('prerendered', PAGE, sector, {k: len(v) for k, v in out.items()})
asyncio.run(main())

"""Render the social image and app icons with Playwright (python). Run after npm run build: python3 scripts/render-meta.py"""
import asyncio, pathlib
from playwright.async_api import async_playwright
ROOT = pathlib.Path(__file__).resolve().parent.parent
WM = 'M6 6H66L88 28V38L76 50L88 62V72L66 94H6Z M6 50H76 M146 6H202L224 28V72L202 94H146L124 72V28Z M254 94V6L342 94V6 M466 6H378V94H466 M378 50H448'
FONT = 'assets/fonts/inter-tight.woff2'
OG = f'''<html><head><style>@font-face{{font-family:I;src:url({FONT})}}body{{margin:0;width:1200px;height:630px;background:#0a0a0a;color:#f3f3f1;font-family:I,sans-serif;display:grid;grid-template-columns:1fr 1fr}}
.l{{padding:56px;display:flex;flex-direction:column;justify-content:space-between;background:#111}} h1{{margin:0;font-weight:500;font-size:76px;line-height:.92;letter-spacing:-.035em;text-transform:uppercase}}
.r{{background:#fb1515;display:flex;flex-direction:column;justify-content:space-between;padding:56px}} .m{{font:400 15px monospace;text-transform:uppercase;opacity:.8}} .c{{font-size:40px;text-transform:uppercase;letter-spacing:-.03em}}
svg .o{{fill:none;stroke:#fff;stroke-width:11}} svg .i{{fill:none;stroke:#fb1515;stroke-width:5}}</style></head><body>
<div class="l"><p class="m">Pre-orders open · Pay nothing until it ships</p><h1>Robots that live quietly at home</h1></div>
<div class="r"><svg viewBox="-2 -2 476 104" width="480"><path class="o" d="{WM}"/><path class="i" d="{WM}"/></svg><span class="c">Reserve free →</span></div></body></html>'''
ICON = '''<html><body style="margin:0;width:512px;height:512px;background:#fb1515;display:grid;place-items:center"><svg viewBox="0 0 64 64" width="512" height="512"><rect width="64" height="64" fill="#fb1515"/><path d="M17 14h22l8 8v4l-4 6 4 6v4l-8 8H17z M17 32h26" fill="none" stroke="#fff" stroke-width="5"/></svg></body></html>'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        tmp = ROOT / 'site/_og.html'; tmp.write_text(OG)
        pg = await b.new_page(viewport={'width': 1200, 'height': 630}); await pg.goto(tmp.as_uri()); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300); tmp.unlink()
        await pg.screenshot(path=str(ROOT / 'src/assets/og.png'))
        for s in (180, 192, 512):
            pg = await b.new_page(viewport={'width': 512, 'height': 512}, device_scale_factor=s / 512); await pg.set_content(ICON)
            await pg.screenshot(path=str(ROOT / f'src/assets/icon-{s}.png'))
        await b.close()
asyncio.run(main())

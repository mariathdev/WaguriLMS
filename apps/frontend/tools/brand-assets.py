"""Render the official Waguri vectors at the sizes used by the application."""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
brand = root / 'public/brand'
docs = root.parents[1] / 'docs/brand'
symbol = (brand / 'waguri-mark.svg').read_text().replace('#53647b', '#1C1C1C')
wordmark = (brand / 'waguri-wordmark.svg').read_text()

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=shutil.which('chromium'))
    page = browser.new_page()

    def render(source, file, width, height):
        page.set_viewport_size(dict(width=width, height=height))
        page.set_content('<style>body{margin:0}body>svg{width:100%;height:100%}</style>' + source)
        page.screenshot(path=str(file), omit_background=True)

    for suffix in ['', '-white']:
        def variant(svg):
            if not suffix:
                return svg
            return svg.replace('#fff"', '#181819"').replace('#FFFFFF', '#181819').replace('#18181A', '#FFFFFF').replace('#1C1C1C', '#FFFFFF')

        render(variant(wordmark), brand / f'waguri-wordmark{suffix}.png', 600, 165)
        render(variant(symbol), brand / f'waguri-mark{suffix}.png', 228, 117)

    render(symbol, root / 'src/app/icon.png', 64, 64)
    render(symbol, root / 'src/app/apple-icon.png', 180, 180)
    render(symbol, docs / 'waguri-mark.png', 192, 192)
    (docs / 'waguri-mark.svg').write_text(symbol)
    browser.close()

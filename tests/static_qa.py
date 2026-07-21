#!/usr/bin/env python3
import json
import pathlib
import re
import sys
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parents[1]


class AuditParser(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.refs = []
        self.images = []
        self.buttons = []
        self.controls = []
        self.dialogs = []

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        if data.get('id'):
            self.ids.append(data['id'])
        if tag in {'script', 'img', 'link'}:
            key = 'href' if tag == 'link' else 'src'
            if data.get(key):
                self.refs.append((tag, data[key]))
        if tag == 'a' and data.get('href', '').startswith('#'):
            self.controls.append(('href', data['href'][1:]))
        if data.get('aria-controls'):
            self.controls.append(('aria-controls', data['aria-controls']))
        if tag == 'img':
            self.images.append(data)
        if tag == 'button':
            self.buttons.append(data)
        if tag == 'dialog':
            self.dialogs.append(data)


def fail(message):
    print('FAIL:', message)
    return 1


def main():
    failures = 0
    html_path = ROOT / 'index.html'
    parser = AuditParser()
    parser.feed(html_path.read_text(encoding='utf-8'))

    duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
    if duplicates:
        failures += fail('duplicate ids: ' + ', '.join(duplicates))

    id_set = set(parser.ids)
    missing_controls = sorted({target for _, target in parser.controls if target and target not in id_set and target != 'top'})
    if missing_controls:
        failures += fail('missing internal targets: ' + ', '.join(missing_controls))

    for tag, ref in parser.refs:
        if ref.startswith(('http:', 'https:', 'data:', '#')):
            continue
        clean = ref.split('?', 1)[0].split('#', 1)[0]
        if clean and not (ROOT / clean).exists():
            failures += fail(f'missing {tag} asset: {ref}')

    for index, image in enumerate(parser.images, 1):
        if 'alt' not in image:
            failures += fail(f'image {index} lacks alt text')
        if not image.get('width') or not image.get('height'):
            failures += fail(f'image {index} lacks intrinsic dimensions')

    for index, button in enumerate(parser.buttons, 1):
        if button.get('type') != 'button':
            failures += fail(f'button {index} lacks type=button')

    manifest = json.loads((ROOT / 'manifest.webmanifest').read_text(encoding='utf-8'))
    for required in ('name', 'short_name', 'start_url', 'display', 'icons'):
        if required not in manifest:
            failures += fail(f'manifest lacks {required}')
    for icon in manifest.get('icons', []):
        if not (ROOT / icon['src']).exists():
            failures += fail('manifest icon missing: ' + icon['src'])

    sw_text = (ROOT / 'sw.js').read_text(encoding='utf-8')
    core_block = re.search(r'const CORE = \[(.*?)\];', sw_text, re.S)
    if not core_block:
        failures += fail('service worker core list not found')
    else:
        for ref in re.findall(r"['\"](\.\/[^'\"]+)['\"]", core_block.group(1)):
            relative = ref[2:]
            if relative and not (ROOT / relative).exists():
                failures += fail('service worker cache target missing: ' + ref)

    js_text = (ROOT / 'app.js').read_text(encoding='utf-8')
    for required in ('WHO–ITU H.870', '4P3X AI™ Safety Agent', 'VexSpark™', 'Concept evidence is not certification'):
        if required not in (html_path.read_text(encoding='utf-8') + js_text):
            failures += fail('required integrity wording missing: ' + required)

    render_files = sorted((ROOT / 'assets/renders').glob('*.png'))
    if len(render_files) != 3:
        failures += fail(f'expected 3 original renders, found {len(render_files)}')
    if any(item.stat().st_size < 500_000 for item in render_files):
        failures += fail('one or more high-definition renders appears unexpectedly small')

    print(f'Audited {len(parser.ids)} ids, {len(parser.buttons)} buttons, {len(parser.images)} images, {len(render_files)} renders.')
    if failures:
        print(f'STATIC QA FAILED: {failures} issue(s)')
        return 1
    print('STATIC QA PASS: structure, accessibility basics, links, assets, manifest, offline cache and integrity wording')
    return 0


if __name__ == '__main__':
    sys.exit(main())

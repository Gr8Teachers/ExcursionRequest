"""Builds ../index.html: one self-contained file with the libraries, unit lists and images inlined.
Run from anywhere:  python3 src/build.py
"""
import json, base64, os
d = os.path.dirname(os.path.abspath(__file__))
h = open(d + '/app.html').read()
q = open(d + '/lib/qrcode-generator-1.4.4/qrcode.js').read()
j = open(d + '/lib/jsqr-1.4.0/dist/jsQR.js').read()
for s in (q, j):
    assert '</script' not in s.lower()
u = json.dumps(json.load(open(d + '/units.json')), ensure_ascii=False).replace('<', '\\u003c')
assert h.count('/*@@UNITS@@*/{}') == 1
h = h.replace('/*@@UNITS@@*/{}', u)
pl = json.dumps(json.load(open(d + '/places.json')), ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
assert h.count('/*@@PLACES@@*/{}') == 1
h = h.replace('/*@@PLACES@@*/{}', pl)
i18n = json.dumps(json.load(open(d + '/i18n.json')), ensure_ascii=False).replace('<', '\\u003c')
assert h.count('/*@@I18N@@*/{}') == 1
h = h.replace('/*@@I18N@@*/{}', i18n)
docs = open(d + '/docs.js').read()
img = {}
for f in sorted(os.listdir(d + '/img')):
    k, ext = os.path.splitext(f)
    mt = 'image/png' if ext == '.png' else 'image/jpeg'
    img[k] = 'data:' + mt + ';base64,' + base64.b64encode(open(d + '/img/' + f, 'rb').read()).decode()
assert docs.count('/*@@IMG@@*/{}') == 1
docs = docs.replace('/*@@IMG@@*/{}', json.dumps(img))
assert h.count('/*@@DOCS@@*/') == 1
h = h.replace('/*@@DOCS@@*/', docs)
h = h.replace('/*@@QRGEN@@*/', q).replace('/*@@JSQR@@*/', j)
out = os.path.join(d, '..', 'index.html')
open(out, 'w').write(h)
print('wrote', os.path.normpath(out), len(h), 'bytes')

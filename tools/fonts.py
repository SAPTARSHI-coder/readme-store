#!/usr/bin/env python3
"""Turn open-licence fonts into letter outlines, so every card looks the same on every device.
Run once: python3 tools/fonts.py <folder with the .ttf files> kit/fonts.json"""
import json, math, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
SRC, OUT = sys.argv[1:3]
FACES = dict(sans=('geist-latin.ttf', (400, 500, 600, 700, 800, 900)), mono=('geist-mono-latin.ttf', (400, 500, 600, 700, 800)), serif=('alegreya-latin-wght-normal.ttf', (500, 700, 800)), italic=('alegreya-latin-wght-italic.ttf', (500, 700)))
CH = [chr(c) for c in range(32, 127)] + [chr(c) for c in range(0xA1, 0x100) if c != 0xAD] + list('–—‘’“”•…′″‹›€™↑↓−ŒœĂ')
DRAW = list('→←↗●★✓')
out = {}
for name, (file, weights) in FACES.items():
    f = TTFont(f'{SRC}/{file}'); cm = f.getBestCmap(); upm = f['head'].unitsPerEm; face = {'w': {}, 'k': {}}
    for w in weights:
        gs = f.getGlyphSet(location={'wght': w}); G = {}
        def grab(ch, T=(1, 0, 0, 1, 0, 0)):
            p = SVGPathPen(gs, ntos=lambda v: str(round(v))); g = gs[cm[ord(ch)]]; g.draw(TransformPen(p, T)); return p.getCommands(), round(g.width)
        for ch in CH:
            if ord(ch) in cm: d, a = grab(ch); G[ch] = [a, d]
        adv = G['0'][0]; mid = 355; poly = lambda P: 'M' + 'L'.join(f'{round(x)} {round(y)}' for x, y in P) + 'Z'
        if 0x2191 in cm:
            for ch, deg in (('→', -90), ('←', 90), ('↗', -45)):
                r = math.radians(deg); c, s = math.cos(r), math.sin(r); g = gs[cm[0x2191]]; gx = g.width / 2; cx = max(adv, 600) / 2
                G[ch] = [max(adv, 600), grab('↑', (c, s, -s, c, cx - c * gx + s * 345, 345 - s * gx - c * 345))[0]]
        R = 150; G['●'] = [600, f'M{300-R} {mid}a{R} {R} 0 1 0 {2*R} 0a{R} {R} 0 1 0 {-2*R} 0Z']
        G['★'] = [640, poly([(320 + (300 if i % 2 == 0 else 122) * math.cos(math.pi/2 + i*math.pi/5), 330 + (300 if i % 2 == 0 else 122) * math.sin(math.pi/2 + i*math.pi/5)) for i in range(10)])]
        G['✓'] = [600, poly([(90, 330), (150, 390), (245, 295), (450, 560), (515, 505), (250, 175)])]
        face['w'][str(w)] = G
    if name != 'mono' and 'GPOS' in f:                                  # pair spacing, letters and figures only
        T = f['GPOS'].table; idx = {i for fr in T.FeatureList.FeatureRecord if fr.FeatureTag == 'kern' for i in fr.Feature.LookupListIndex}; ST = []
        for i in idx:
            for st in T.LookupList.Lookup[i].SubTable:
                if st.LookupType == 9: st = st.ExtSubTable
                if st.LookupType == 2: ST.append(st)
        def kern(a, b):
            ga, gb = cm[ord(a)], cm[ord(b)]
            for st in ST:
                if ga not in st.Coverage.glyphs: continue
                if st.Format == 1:
                    for r in st.PairSet[st.Coverage.glyphs.index(ga)].PairValueRecord:
                        if r.SecondGlyph == gb: return (r.Value1.XAdvance or 0) if r.Value1 else 0
                else:
                    v = st.Class1Record[st.ClassDef1.classDefs.get(ga, 0)].Class2Record[st.ClassDef2.classDefs.get(gb, 0)].Value1
                    if v and getattr(v, 'XAdvance', 0): return v.XAdvance
            return 0
        A = [c for c in map(chr, range(33, 127)) if ord(c) in cm]
        for a in A:
            for b in A:
                k = kern(a, b)
                if k: face['k'][a + b] = k
    out[name] = face; print(name, {w: len(g) for w, g in face['w'].items()}, 'pairs', len(face['k']), 'upm', upm)
json.dump(out, open(OUT, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))

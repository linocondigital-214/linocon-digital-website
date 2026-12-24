#!/usr/bin/env python3
"""LinoCon article banner generator (used by the weekly article task).

Usage (from the repo root): python3 scripts/article-banner/make_banner.py scripts/article-banner/specs/<slug>.json .
spec.json keys:
  slug      article slug (output names)
  pill      service label, e.g. "LOCAL SEO" / "WEBSITE CREATION" / "BACKLINK BUILDING"
  icon      one of: monitor, search, pin, link, chart, book, shield, globe
  title     main headline (white)
  subtitle  optional second line (gradient)
  lead      one short sentence under the headline
  panel     short heading shown in the right-hand card window tab
  items     3-5 short checklist lines for the right-hand card
Writes: /tmp/<slug>-banner.png (1600x900, for checking), REPO/public/articles/<slug>-1600.webp and -800.webp
Logo = exact copy of src/components/Logo.jsx (soft purple-pink look is correct, never recolor).
"""
import json, math, os, subprocess, sys, html as H
from PIL import Image
spec = json.load(open(sys.argv[1])); repo = sys.argv[2]
here = os.path.dirname(os.path.abspath(__file__))

def bundle(n, amp, freq, phase0, spread, y0, tilt):
    out = []
    for i in range(n):
        t = i/(n-1); pts = []
        for x in range(-50, 1700, 20):
            y = y0+tilt*x+amp*(0.6+0.4*t)*math.sin(freq*x/1600*2*math.pi+phase0+t*spread)+t*40
            pts.append(f"{x},{y:.1f}")
        out.append('<polyline points="%s"/>' % " ".join(pts))
    return "\n".join(out)
a = bundle(46, 70, 1.0, 1.2, 1.4, 190, -0.02); b = bundle(46, 80, 0.9, 4.3, 1.2, 180, 0.0)
swirl = f'''<svg class="swirl" viewBox="0 0 1600 900"><defs><linearGradient id="sw" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
<stop offset="0" stop-color="#2E6BFF" stop-opacity="0"/><stop offset="0.15" stop-color="#2E6BFF"/><stop offset="0.48" stop-color="#8B3DFF"/>
<stop offset="0.7" stop-color="#FF6A3D"/><stop offset="1" stop-color="#FF6A3D" stop-opacity="0.6"/></linearGradient>
<filter id="glow"><feGaussianBlur stdDeviation="6"/></filter></defs>
<g fill="none" stroke="url(#sw)" stroke-width="0.9" opacity="0.5" filter="url(#glow)">{a}{b}</g>
<g fill="none" stroke="url(#sw)" stroke-width="0.8" opacity="0.65">{a}</g><g fill="none" stroke="url(#sw)" stroke-width="0.8" opacity="0.55">{b}</g></svg>'''
def logo(gid):
    return f'<svg viewBox="0 0 30 24" fill="none"><defs><linearGradient id="{gid}" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#2E6BFF"/><stop offset="100%" stop-color="#FF6A3D"/></linearGradient></defs><path d="M2 20 L9 9" stroke="url(#{gid})" stroke-width="4" stroke-linecap="round"/><path d="M11 20 L18 5" stroke="url(#{gid})" stroke-width="4" stroke-linecap="round"/><path d="M20 20 L28 2" stroke="url(#{gid})" stroke-width="4" stroke-linecap="round"/></svg>'
ICONS = {
 'monitor': '<rect x="2.5" y="3.5" width="19" height="13" rx="1.5"/><path d="M12 16.5v4M8 20.5h8"/>',
 'search': '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5l5 5"/>',
 'pin': '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
 'link': '<path d="M10 14a4 4 0 005.7 0l3.5-3.5a4 4 0 00-5.7-5.7L12 6.3"/><path d="M14 10a4 4 0 00-5.7 0l-3.5 3.5a4 4 0 005.7 5.7L12 17.7"/>',
 'chart': '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 'book': '<path d="M4 4.5A1.5 1.5 0 015.5 3H20v16H5.5A1.5 1.5 0 004 20.5z"/><path d="M4 20.5A1.5 1.5 0 005.5 22H20"/>',
 'shield': '<path d="M12 2.5l8 3v6c0 5-3.5 8.6-8 10-4.5-1.4-8-5-8-10v-6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 'globe': '<circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c3 3 3 16 0 19M12 2.5c-3 3-3 16 0 19"/>',
}
icon = ICONS.get(spec.get('icon', 'monitor'), ICONS['monitor'])
check = '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="11" fill="#2E6BFF"/><path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
e = H.escape
items = "".join(f'<div class="item">{check}<span>{e(i)}</span></div>' for i in spec['items'])
sub = f'<span class="sub">{e(spec["subtitle"])}</span>' if spec.get('subtitle') else ''
doc = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:SG;src:url(SpaceGrotesk-Bold.ttf);font-weight:700}}
@font-face{{font-family:IN;src:url(Inter-Regular.otf);font-weight:400}}
@font-face{{font-family:IN;src:url(Inter-SemiBold.otf);font-weight:600}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{width:1600px;height:900px;background:#0B0B12;overflow:hidden;position:relative;font-family:IN;color:#fff}}
.bg{{position:absolute;inset:0;background:radial-gradient(700px 500px at 1350px 120px,rgba(255,106,61,.26),transparent 70%),radial-gradient(800px 600px at 1150px 720px,rgba(46,107,255,.22),transparent 70%),radial-gradient(600px 400px at 100px 150px,rgba(46,107,255,.15),transparent 70%)}}
.swirl{{position:absolute;inset:0;width:1600px;height:900px}}
.brand{{position:absolute;left:80px;top:30px;display:flex;align-items:center;gap:16px;font-family:SG;font-size:38px}}
.brand .box{{width:56px;height:56px;border-radius:12px;background:#15151f;border:1px solid rgba(255,255,255,.08);display:grid;place-items:center}}
.brand .box svg{{width:36px;height:30px}}
.left{{position:absolute;left:80px;top:140px;width:660px;height:700px;display:flex;flex-direction:column;align-items:flex-start}}
.pill{{height:58px;border-radius:29px;border:2px solid #2E6BFF;background:rgba(11,11,18,.85);display:inline-flex;align-items:center;gap:16px;padding:0 30px 0 22px;font-weight:600;font-size:19px;letter-spacing:.4px}}
.pill svg{{width:28px;height:28px}}
h1{{margin-top:30px;font-family:SG;font-size:var(--fs,60px);line-height:1.13;width:660px}}
h1 .sub{{display:block;margin-top:6px;font-size:.72em;line-height:1.3;background:linear-gradient(90deg,#2E6BFF,#8B3DFF 50%,#FF6A3D);-webkit-background-clip:text;color:transparent}}
.bar{{margin-top:28px;width:151px;height:9px;border-radius:5px;background:#FF6A3D;flex:none}}
p.lead{{margin-top:28px;width:560px;font-size:25px;line-height:38px;color:#d6d6e2}}
.win{{position:absolute;left:800px;top:240px;width:720px;border-radius:22px;background:linear-gradient(180deg,#1a1b2b,#121320);border:1px solid rgba(255,255,255,.12);box-shadow:0 40px 120px rgba(0,0,0,.6),0 0 80px rgba(46,107,255,.25),0 0 0 1px rgba(255,106,61,.15);padding-bottom:36px}}
.top{{height:62px;display:flex;align-items:center;padding:0 22px;gap:9px;border-bottom:1px solid rgba(255,255,255,.07)}}
.dot{{width:13px;height:13px;border-radius:50%}}
.tab{{margin-left:22px;height:36px;padding:0 18px;border-radius:10px 10px 0 0;background:#1f2133;display:flex;align-items:center;gap:10px;font-size:15px;color:#c9cad8;align-self:flex-end}}
.tab svg{{width:16px;height:13px}}
.head{{margin:30px 34px 0;display:flex;align-items:center;gap:18px;font-family:SG;font-size:30px}}
.head .ic{{width:58px;height:58px;border-radius:16px;display:grid;place-items:center;background:linear-gradient(135deg,rgba(46,107,255,.35),rgba(255,106,61,.3));border:1px solid rgba(255,255,255,.14)}}
.head .ic svg{{width:30px;height:30px}}
.list{{margin:28px 34px 0;display:flex;flex-direction:column;gap:18px}}
.item{{display:flex;align-items:center;gap:16px;font-size:23px;color:#e6e6f0;font-weight:600}}
.item svg{{width:28px;height:28px;flex:none}}
</style></head><body>
<div class="bg"></div>{swirl}
<div class="brand"><div class="box">{logo("lg1")}</div>LinoCon Digital</div>
<div class="left" id="left">
<div class="pill"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{icon}</svg>{e(spec["pill"])}</div>
<h1 id="h">{e(spec["title"])}{sub}</h1><div class="bar"></div><p class="lead">{e(spec["lead"])}</p></div>
<div class="win"><div class="top"><div class="dot" style="background:#FF6A3D"></div><div class="dot" style="background:#f5b942"></div><div class="dot" style="background:#3ccf7a"></div>
<div class="tab">{logo("lg2")}LinoCon Digital</div></div>
<div class="head"><div class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{icon}</svg></div>{e(spec["panel"])}</div>
<div class="list">{items}</div></div>
<script>
// shrink the headline until the left column fits above the bottom edge
const L=document.getElementById('left');let fs=62;
while(fs>38){{document.documentElement.style.setProperty('--fs',fs+'px');if(L.scrollHeight<=700)break;fs-=2;}}
window.__fit=fs;
</script></body></html>'''
page = os.path.join(here, '_banner.html'); open(page, 'w').write(doc)
png = os.path.join('/tmp', spec['slug'] + '-banner.png')
subprocess.run(['node', os.path.join(here, 'render.cjs'), page, png], check=True)
im = Image.open(png).convert('RGB')
out = os.path.join(repo, 'public', 'articles', spec['slug'])
im.save(out + '-1600.webp', 'WEBP', quality=82)
im.resize((800, 450), Image.LANCZOS).save(out + '-800.webp', 'WEBP', quality=82)
print('wrote', png, out + '-1600.webp', out + '-800.webp')

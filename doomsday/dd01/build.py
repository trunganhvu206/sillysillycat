#!/usr/bin/env python3
"""Builds index.html + assets/audio.wav for one "Before Doomsday" tip from lines.json, beats.json, timeline.json."""
import json, html, random
import numpy as np, soundfile as sf

TL = json.load(open('timeline.json'))
BEATS = json.load(open('beats.json'))
META = json.load(open('meta_ep.json'))
END = round(TL[-1]['end'] + 0.8, 2)
SR = 24000

# ---------------- audio: voice + low drone + a hit on every beat
v, sr = sf.read('assets/voice.wav'); assert sr == SR
N = int(END * SR); mix = np.zeros(N); mix[:len(v)] += v[:N] * 1.4
rng = np.random.default_rng(7); t = np.arange(N) / SR
drone = (np.sin(2 * np.pi * 55 * t) + 0.5 * np.sin(2 * np.pi * 82.5 * t + 0.3 * np.sin(2 * np.pi * 0.2 * t))) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.25 * t))
mix += drone * 0.05 * np.minimum(1, t / 0.4)
def add(sig, at, g):
    i = int(at * SR); n = min(len(sig), N - i); mix[i:i + n] += sig[:n] * g
def hit():
    n = int(0.35 * SR); tt = np.arange(n) / SR
    return np.sin(2 * np.pi * np.cumsum(45 + 110 * np.exp(-tt * 25)) / SR) * np.exp(-tt * 10) + rng.standard_normal(n) * 0.25 * np.exp(-tt * 40)
def whoosh():
    n = int(0.3 * SR); x = np.convolve(rng.standard_normal(n), np.ones(25) / 25, 'same'); return x * np.sin(np.pi * np.arange(n) / n) ** 2 * 2
for i, b in enumerate(TL):
    add(whoosh(), max(0, b['start'] - 0.2), 0.35); add(hit(), b['start'], 0.5 if i else 0.9)
mix = np.tanh(mix * 1.1) / np.tanh(1.1) * 0.9; mix[-int(0.3 * SR):] *= np.linspace(1, 0, int(0.3 * SR))
sf.write('assets/audio.wav', mix.astype(np.float32), SR)

# ---------------- captions: groups of <=3 words, timed by character share of the line
def groups(line):
    words = line['text'].split(); gs, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or w[-1] in '.,:?!': gs.append(cur); cur = []
    if cur: gs.append(cur)
    tot = sum(len(' '.join(g)) + 2 for g in gs); acc = 0; out = []
    d = line['end'] - line['start']
    for g in gs:
        out.append((line['start'] + d * acc / tot, g)); acc += len(' '.join(g)) + 2
    return out
HL = set(w.lower() for w in META['highlight'])
caps = []
for i, line in enumerate(TL):
    gs = groups(line); nxt = TL[i + 1]['start'] if i + 1 < len(TL) else END
    for j, (s, g) in enumerate(gs):
        e = gs[j + 1][0] if j + 1 < len(gs) else min(nxt, line['end'] + 0.35)
        caps.append((round(s, 3), round(e - s, 3), g))

# ---------------- embers (seeded)
random.seed(3)
embers = [(random.uniform(40, 1040), random.uniform(0, 1), random.uniform(6, 14), random.uniform(5, 11)) for _ in range(34)]

H = []
H.append(f'''<!doctype html>
<html lang="en"><head><meta charset="UTF-8" />
<script src="assets/gsap.min.js"></script>
<style>
@font-face {{ font-family: Pop; src: url(assets/Poppins-Bold.ttf); font-weight: 700; }}
@font-face {{ font-family: Emo; src: url(assets/NotoColorEmoji.ttf); }}
* {{ margin: 0; padding: 0; box-sizing: border-box; }}
html, body {{ width: 1080px; height: 1920px; overflow: hidden; background: #120707; }}
#root {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; font-family: Pop, sans-serif; color: #fff;
  background: radial-gradient(ellipse 120% 55% at 50% 100%, #ff5a1f 0%, #8a1d0c 30%, #2a0a07 62%, #0d0505 100%); }}
.ember {{ position: absolute; border-radius: 50%; background: #ffb347; box-shadow: 0 0 14px #ff7a1a; }}
#hazard {{ position: absolute; left: 0; top: 250px; width: 1080px; height: 34px; background: repeating-linear-gradient(45deg, #ffd400 0 40px, #111 40px 80px); opacity: .9; }}
#hdr {{ position: absolute; left: 0; width: 900px; top: 300px; text-align: center; font-size: 52px; letter-spacing: .04em; color: #ffd400; text-shadow: 0 4px 0 #000; }}
#hdr b {{ color: #fff; }}
.beat {{ position: absolute; left: 0; top: 0; width: 1080px; height: 1920px; }}
.icon {{ position: absolute; left: 0; width: 900px; top: 450px; text-align: center; font-family: Emo; font-size: 300px; line-height: 1; }}
.icon span {{ display: inline-block; }}
.label {{ position: absolute; left: 90px; width: 720px; top: 820px; text-align: center; }}
.label span {{ display: inline-block; background: #ffd400; color: #111; font-size: 76px; line-height: 1.08; padding: 14px 30px 8px; border-radius: 22px; border: 7px solid #111; box-shadow: 0 10px 0 #000; }}
.label.red span {{ background: #ff3b30; color: #fff; }}
.label small {{ display: block; margin-top: 18px; font-size: 40px; color: #fff; text-shadow: 0 3px 0 #000; }}
.cap {{ position: absolute; left: 120px; width: 660px; top: 1150px; text-align: center; font-size: 72px; line-height: 1.1; -webkit-text-stroke: 14px #111; paint-order: stroke fill; }}
.cap i {{ font-style: normal; color: #ffd400; }}
#hook {{ position: absolute; left: 70px; width: 760px; top: 385px; text-align: center; }}
#hook span {{ display: inline-block; background: #fff; color: #111; font-size: 58px; line-height: 1.12; padding: 16px 26px 10px; border-radius: 20px; border: 7px solid #111; }}
#tank {{ position: relative; display: inline-block; width: 230px; height: 330px; border-radius: 115px / 40px; background: linear-gradient(90deg, #9aa3ad, #f4f6f8 45%, #a9b1ba); border: 8px solid #111; }}
#tank:after {{ content: "HOT"; position: absolute; left: 50%; top: 120px; transform: translateX(-50%); font-family: Pop; font-size: 46px; color: #ff3b30; }}
#tank i {{ position: absolute; left: 95px; bottom: -40px; width: 40px; height: 40px; background: #555; border: 6px solid #111; border-radius: 6px; }}
</style></head><body>
<div id="root" data-composition-id="main" data-start="0" data-duration="{END}" data-width="1080" data-height="1920" data-fps="30">
<audio id="aud" class="clip" src="assets/audio.wav" data-start="0" data-duration="{END}" data-track-index="9" data-has-audio="true"></audio>
<div id="bg" class="clip" data-start="0" data-duration="{END}" data-track-index="0">''')
for k, (x, y0, r, sp) in enumerate(embers):
    H.append(f'<div class="ember" id="em{k}" style="left:{x:.0f}px;top:1900px;width:{r:.0f}px;height:{r:.0f}px"></div>')
H.append('</div>')
H.append(f'<div id="hzw" class="clip" data-start="0" data-duration="{END}" data-track-index="1"><div id="hazard"></div><div id="hdr">BEFORE DOOMSDAY <b>· PART {META["n"]}</b></div></div>')
H.append(f'<div id="hookc" class="clip" data-start="0" data-duration="{TL[1]['start']:.3f}" data-track-index="2"><div id="hook"><span>{html.escape(META["hook_card"])}</span></div></div>')
for i, (line, b) in enumerate(zip(TL, BEATS)):
    s = line['start'] if i else 0; e = TL[i + 1]['start'] if i + 1 < len(TL) else END
    icon = '<div id="tank"><i></i></div>' if b['icon'] == 'TANK' else ''.join(f'<span>{c}</span>' for c in b['icon'].split())
    lab = f'<div class="label{" red" if b.get("red") else ""}" id="lb{i}"><span>{html.escape(b["label"])}</span>' + (f'<small>{html.escape(b["small"])}</small>' if b.get('small') else '') + '</div>'
    top = ' style="top:610px;font-size:210px"' if i == 0 else ''
    if i and len(b['icon'].split()) >= 3: top = ' style="top:500px;font-size:210px"'
    H.append(f'<div class="beat clip" id="bt{i}" data-start="{s:.3f}" data-duration="{e - s:.3f}" data-track-index="3"><div class="icon" id="ic{i}"{top}>{icon}</div>{lab}</div>')
for k, (s, d, g) in enumerate(caps):
    txt = ' '.join(f'<i>{html.escape(w)}</i>' if w.lower().strip('.,:?!') in HL or w.lower() in HL else html.escape(w) for w in g)
    H.append(f'<div class="cap clip" id="cp{k}" data-start="{s:.3f}" data-duration="{d:.3f}" data-track-index="4"><div id="cpi{k}">{txt}</div></div>')
H.append('</div><script>\nconst tl = gsap.timeline({ paused: true });')
for k, (x, y0, r, sp) in enumerate(embers):
    dur = 1920 / (sp * 25); off = -y0 * dur; reps = int(END / dur) + 2
    H.append(f'tl.fromTo("#em{k}", {{y: 0, x: 0}}, {{y: -2000, x: {random.uniform(-120, 120):.0f}, duration: {dur:.2f}, ease: "none", repeat: {reps}}}, {off:.2f});')
H.append('tl.fromTo("#hook span", {rotation: -2}, {rotation: 2, duration: 0.4, ease: "sine.inOut", yoyo: true, repeat: 3}, 0);')
for i, line in enumerate(TL):
    s = line['start'] if i else 0
    if i == 0:
        H.append('tl.to("#ic0 > *", {scale: 1.12, duration: 0.3, ease: "sine.inOut", yoyo: true, repeat: 3, stagger: 0.15}, 0);'); continue
    H.append(f'tl.fromTo("#ic{i} > *", {{scale: 0.2, rotation: -20}}, {{scale: 1, rotation: 0, duration: 0.35, ease: "back.out(2.2)", stagger: 0.08}}, {s:.3f});')
    H.append(f'tl.to("#ic{i}", {{y: -18, duration: 0.5, ease: "sine.inOut", yoyo: true, repeat: 3}}, {s + 0.4:.3f});')
    H.append(f'tl.fromTo("#lb{i} span", {{scale: 2.2, opacity: 0, rotation: 4}}, {{scale: 1, opacity: 1, rotation: -2, duration: 0.25, ease: "power4.in"}}, {s + 0.15:.3f});')
    H.append(f'tl.fromTo("#bt{i}", {{x: -12}}, {{x: 0, duration: 0.25, ease: "elastic.out(1.2, 0.3)"}}, {s + 0.4:.3f});')
for k, (s, d, g) in enumerate(caps):
    H.append(f'tl.fromTo("#cpi{k}", {{scale: 0.55}}, {{scale: 1, duration: 0.16, ease: "back.out(2)"}}, {s:.3f});')
H.append('window.__timelines = window.__timelines || {}; window.__timelines["main"] = tl; tl.seek(0);\n</script></body></html>')
open('index.html', 'w').write('\n'.join(H))
print('built', END, 's,', len(caps), 'captions')

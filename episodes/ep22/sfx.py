def om(t0, d, g=0.12, f=147):   # soft throat hum
    n = int(d * SR); tt = np.arange(n) / SR; x = sum(np.sin(2 * np.pi * f * h * tt + 0.3 * np.sin(2 * np.pi * 5 * tt)) / h ** 1.4 for h in (1, 2, 3, 4)); add(x * np.sin(np.pi * tt / d), t0, g)
def ping(t0, fs=(1319, 1568, 2093), g=0.2):
    for i, f in enumerate(fs): add(pluck(f, 0.35), t0 + i * 0.09, g)
def gong(t0, g=0.25):
    n = int(1.6 * SR); tt = np.arange(n) / SR; add(sum(np.sin(2 * np.pi * f * tt) * a for f, a in ((523, 1), (1410, 0.5), (2790, 0.25))) * np.exp(-tt * 3), t0, g)
def breath(t0, d, g=0.5):
    n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(9) / 9, 'same'); add(x * np.sin(np.pi * np.arange(n) / n) ** 0.7, t0, g)
def slide(t0, d, g=0.5):
    n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(4) / 4, 'same'); add(x * np.linspace(0.3, 1, n) * np.minimum(1, (n - np.arange(n)) / 800), t0, g)
E = lambda i: S(i) + TL[i]["dur"]
# 0: singing bowl, ommm, cat tail swish
gong(S(0)); om(S(0) + 0.3, 1.8); om(S(0) + 2.2, 1.7); add(pluck(165, 0.4), S(0) + ct(0, "won't"), 0.3)
# 1: hop, FLOP
tl = S(1) + ct(1, "lie") - 0.12; add(whoosh(0.3), tl, 0.45); add(thud(0.25), tl + 0.42, 0.9)
# 2: big body swings over, hands land, shock, om
td = S(2) + ct(2, "downward"); add(whoosh(0.5), td - 0.35, 0.6); add(thud(0.25), td + 0.22, 0.8); add(pop(), td + 0.3, 0.4); om(td + 0.4, 1.3)
# 3: wind-up, BAP
tn = S(3) + ct(3, "nose.") + 0.05; add(whoosh(0.2), tn - 0.2, 0.5); add(thud(0.12), tn, 1.0); add(pop(), tn, 0.7); add(squeak(), tn + 0.05, 0.3)
# 4: halo bowl, inhale, long exhale
tc = S(4) + ct(4, "closes") + 0.35; tb = S(4) + ct(4, "breathes!") + 0.05; gong(tc, 0.2); breath(tc, max(0.3, tb - tc), 0.3); breath(tb, E(4) - tb, 0.8)
# 5: tug, YOINK, wobble
ts = S(5) + ct(5, "steal") + 0.1; slide(ts, 0.45, 0.45); add(squeak(), ts + 0.05, 0.4); add(thud(0.25), ts + 0.32, 0.8)
# 6: hands land, timer ticks
tp = S(6) + ct(6, "planks") + 0.3; add(thud(0.25), tp, 0.8); add(pop(), tp + 0.02, 0.4)
t_ = tp + 0.12
while t_ < E(6) - 0.05: add(pluck(1200, 0.04), t_, 0.22); t_ += 0.12
# 7: leap, CRACK
tj = S(7) + ct(7, "jump") - 0.05; tk = S(7) + ct(7, "back.") + 0.12; add(whoosh(max(0.3, tk - tj)), tj, 0.6)
for i, o in enumerate((0, 0.035, 0.06, 0.1)):
    n = int(0.05 * SR); add(rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 90), tk + o, 1.0 - i * 0.12)
add(thud(0.35), tk + 0.02, 1.0); add(boom(), tk, 0.35)
# 8: he rises, angelic sparkle
tf = S(8) + ct(8, "fixes") + 0.1; add(whoosh(0.4), tf - 0.3, 0.4); ping(tf + 0.1, (1047, 1319, 1568, 2093)); add(pluck(165, 0.5), tf + 0.55, 0.3)
# 9: rubbery stretch
ts9 = S(9) + ct(9, "stretches") + 0.1; n = int(0.6 * SR); tt = np.arange(n) / SR; f = 220 + 700 * (tt / 0.6) ** 1.5 + 25 * np.sin(2 * np.pi * 18 * tt)
add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * tt / 0.6) ** 0.5, ts9, 0.3); add(squeak(), ts9 + 0.6, 0.4); add(pop(), ts9 + 0.62, 0.4)
# 10: bowl again (loop)
gong(S(10), 0.2); om(S(10) + 0.2, 1.9); add(pluck(165, 0.5), S(10) + ct(10, "stretch.") + 0.15, 0.3)

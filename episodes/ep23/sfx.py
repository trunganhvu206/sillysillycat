def rustle(t0, d, g=0.4):
    n = int(d * SR); x = np.convolve(rng.standard_normal(n), np.ones(5) / 5, 'same'); tt = np.arange(n) / SR; add(x * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 3 * tt))) * np.sin(np.pi * tt / d) ** 0.5, t0, g)
def flap(t0, g=0.45):
    n = int(0.35 * SR); x = np.convolve(rng.standard_normal(n), np.ones(12) / 12, 'same'); tt = np.arange(n) / SR; add(x * np.exp(-tt * 9) * np.minimum(1, tt / 0.01) * 3, t0, g)
def zipper(t0, d, g=0.35):
    n = int(d * SR); tt = np.arange(n) / SR; f = 60 + 90 * tt / d; ph = np.cumsum(f) / SR; x = np.where((ph % 1) < 0.15, 1.0, 0.0) * rng.standard_normal(n); add(np.convolve(x, np.ones(3) / 3, 'same') * 1.5, t0, g)
def ping(t0, fs=(1319, 1568, 2093), g=0.2):
    for i, f in enumerate(fs): add(pluck(f, 0.35), t0 + i * 0.09, g)
E = lambda i: S(i) + TL[i]["dur"]
# 0: sheet flaps in the air, tail swish on "won't"
for k in range(5): flap(S(0) + 0.15 + k * 0.84)
add(pluck(165, 0.4), S(0) + ct(0, "won't"), 0.3)
# 1: sheet floats down, cat dives under, wiggle rustle
td = S(1) + ct(1, "dive") - 0.05; add(whoosh(0.8), S(1) + 0.15, 0.35); add(whoosh(0.35), td, 0.5); add(thud(0.2), td + 0.4, 0.6); rustle(td + 0.45, E(1) - td - 0.45, 0.35)
# 2: tuck tuck tuck, then pop on "in!"
tt = S(2) + ct(2, "tucks") + 0.15
for k in range(4): add(thud(0.12), tt + k * 0.13, 0.55); flap(tt + k * 0.13, 0.2)
add(pop(), S(2) + ct(2, "in!"), 0.5); add(squeak(), S(2) + ct(2, "in!") + 0.05, 0.25)
# 3: hand smoothing, SWAT, he yanks back
rustle(S(3), ct(3, "hand.") - 0.1, 0.25); th = S(3) + ct(3, "hand.") - 0.05
add(whoosh(0.2), th - 0.15, 0.6); add(thud(0.12), th, 1.0); add(pop(), th, 0.6); add(squeak(), th + 0.05, 0.35); add(whoosh(0.3), th + 0.08, 0.4)
# 4: mitts pop on, pat pat pat
tp = S(4) + ct(4, "puts") + 0.1; add(pop(), tp, 0.6); add(pop(), tp + 0.08, 0.5); ping(tp + 0.1, (988, 1319), 0.15)
tm = S(4) + ct(4, "mitts!") + 0.05; t_ = tm
while t_ < E(4) - 0.05: add(thud(0.15), t_, 0.5); t_ += np.pi / 11
# 5: hop up from the floor, FLOP
tl = S(5) + ct(5, "lie") - 0.15; add(whoosh(0.45), tl, 0.5); add(thud(0.3), tl + 0.45, 0.9); flap(tl + 0.45, 0.35)
# 6: duvet folds over, ZZZIP
tz = S(6) + ct(6, "zips") + 0.05; add(whoosh(0.5), tz - 0.3, 0.55); add(thud(0.25), tz + 0.2, 0.7); zipper(tz + 0.2, 0.35); add(pop(), tz + 0.5, 0.4); add(squeak(), tz + 0.55, 0.3)
# 7: hop onto the pillow, roll + purr
add(whoosh(0.3), S(7), 0.4); add(thud(0.2), S(7) + 0.35, 0.5); tr = S(7) + ct(7, "roll") - 0.05; rustle(tr, E(7) - tr, 0.45); add(purr(E(7) - tr), tr, 0.35)
# 8: he picks it up, fur POOF
add(whoosh(0.4), S(8) + 0.05, 0.35); to = S(8) + ct(8, "orange!") - 0.15
n = int(0.5 * SR); tt_ = np.arange(n) / SR; add(np.convolve(rng.standard_normal(n), np.ones(8) / 8, 'same') * np.exp(-tt_ * 7) * 2, to, 0.6); add(pop(), to, 0.5); add(squeak(), to + 0.1, 0.35)
# 9: rips everything off, then a fresh sheet
ts = S(9) + ct(9, "starts") + 0.05; add(whoosh(0.6), ts - 0.15, 0.9); add(boom(), ts, 0.3); flap(ts, 0.6); flap(ts + 0.12, 0.5)
tv = S(9) + ct(9, "over!"); flap(tv, 0.5); ping(tv + 0.1, (1047, 1319, 1568), 0.18)
# 10: flapping again (loop)
for k in range(3): flap(S(10) + 0.2 + k * 0.84)
add(pluck(165, 0.5), S(10) + ct(10, "finish.") + 0.15, 0.3)

def drone(t0, d, f=110, g=0.2, fade=0.06):   # vacuum motor: hum + filtered hiss
    n = int(d * SR); tt = np.arange(n) / SR; fr = f * (1 + 0.01 * np.sin(2 * np.pi * 7 * tt))
    ph = np.cumsum(fr) / SR; x = sum(np.sin(2 * np.pi * h * ph) * a for h, a in ((1, 0.5), (2, 0.35), (3, 0.25), (5, 0.12)))
    x = x + np.convolve(rng.standard_normal(n), np.ones(5) / 5, 'same') * 0.9
    e = np.minimum(1, np.minimum(tt, d - tt) / fade); add(x * e * 0.5, t0, g)
def powerdown(t0, g=0.35, f0=330):
    n = int(0.6 * SR); tt = np.arange(n) / SR; f = f0 * np.exp(-tt * 5) + 40
    add((np.sin(2 * np.pi * np.cumsum(f) / SR) + np.convolve(rng.standard_normal(n), np.ones(5) / 5, 'same') * 0.6) * np.exp(-tt * 5), t0, g)
def hiss_(t0, d, g=0.35):
    n = int(d * SR); x = np.diff(rng.standard_normal(n + 1)); add(x * np.sin(np.pi * np.arange(n) / n) ** 0.5, t0, g)
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
def slurp(t0, d, g=0.4):
    n = int(d * SR); tt = np.arange(n) / SR; f = 500 + 300 * np.sin(2 * np.pi * 5 * tt)
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * tt)) * np.sin(np.pi * tt / d), t0, g)
E = lambda i: S(i) + TL[i]["dur"]
# 0: purr while napping, the vacuum rolls in, cat startles
add(purr(1.8), S(0) + 0.05, 0.18)
drone(S(0), E(0) - S(0) + 0.02, 110, 0.13)
tv = S(0) + ct(0, "vacuum") + 0.1; add(pluck(1568, 0.15), tv, 0.3); add(whoosh(0.2), tv, 0.4)
# 1: vacuum on, hiss
drone(S(1), TL[1]["dur"] + 0.02, 110, 0.14); hiss_(S(1) + ct(1, "hiss") - 0.05, 0.9, 0.3)
# 2: dial click, TURBO: louder and higher
tt = S(2) + ct(2, "turns") + 0.15
drone(S(2), tt - S(2), 110, 0.14); add(pluck(1200, 0.05), tt - 0.03, 0.4); drone(tt, E(2) - tt + 0.02, 175, 0.24, 0.03); add(whoosh(0.5), tt + 0.1, 0.5)
# 3: hop onto the cord, plop, YANK (vacuum lurches)
tc = S(3) + ct(3, "cord.") + 0.05
drone(S(3), TL[3]["dur"] + 0.02, 150, 0.18); add(whoosh(0.3), tc - 0.35, 0.5); add(thud(0.2), tc, 0.8); add(thud(0.1), tc + 0.3, 0.7); add(pop(), tc + 0.3, 0.3)
# 4: vacuum lifted onto the cat: slurp
tv4 = S(4) + ct(4, "vacuums") + 0.15
drone(S(4), TL[4]["dur"] + 0.02, 150, 0.17); slurp(tv4, E(4) - tv4 - 0.05, 0.3); add(squeak(), tv4 + 0.1, 0.3); add(squeak(), tv4 + 0.6, 0.25)
# 5: tug tug, POP, power down, silence
tq = S(5) + ct(5, "plug.") + 0.08
drone(S(5), tq - S(5), 150, 0.16)
for i in range(3): add(thud(0.05), S(5) + ct(5, "pull") + i * 0.15, 0.4)
add(pop(), tq, 0.9); powerdown(tq + 0.02, 0.4); add(pluck(165, 0.5), tq + 0.6, 0.3)
# 6: cordless spins up (higher whine), cat grumbles
tcd = S(6) + ct(6, "cordless") + 0.1
add(whoosh(0.3), S(6) + ct(6, "has"), 0.4); ping(tcd - 0.15, (880, 1320), 0.18); drone(tcd, E(6) - tcd + 0.02, 260, 0.16, 0.15)
# 7: robot drops, clack, beeps, cha-ching
add(whoosh(0.25), S(7) + 0.1, 0.5); add(thud(0.15), S(7) + 0.4, 0.8); add(pluck(1200, 0.05), S(7) + 0.4, 0.4)
ping(S(7) + 0.7, (1568, 2093), 0.15); ping(S(7) + ct(7, "200"))
# 8: sniff, hop on, robot hums off
for i in range(3): add(hat(), S(8) + 0.25 + i * 0.22, 0.3)
ti = S(8) + ct(8, "it."); add(whoosh(0.3), ti - 0.35, 0.45); add(thud(0.15), ti, 0.7); drone(ti, E(8) - ti + 0.02, 220, 0.07, 0.2)
# 9: robot speeds up, BONK, cat flies, PFFT
tb = S(9) + ct(9, "litter") + 0.2
drone(S(9), tb - S(9), 220, 0.08); add(thud(0.3), tb, 1.0); add(boom(), tb, 0.3); add(whoosh(0.35), tb + 0.02, 0.6)
add(thud(0.2), tb + 0.4, 0.7)
n = int(0.5 * SR); add(np.convolve(rng.standard_normal(n), np.ones(3) / 3, 'same') * np.exp(-np.arange(n) / SR * 7), tb + 0.4, 0.5)
# 10: robot keeps bonking the box, snore-purr, loop
for k in range(8):
    tk = S(10) + (k + 0.5) * np.pi / 4.2 - 0.1
    if tk < E(10) - 0.1: add(thud(0.08), tk, 0.35); add(pluck(900, 0.04), tk, 0.12)
add(purr(1.6), S(10) + 0.9, 0.2); add(pluck(196, 0.6), S(10) + ct(10, "nap."), 0.3)

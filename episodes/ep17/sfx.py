def crinkle(t0, d=0.6, g=0.3):
    for i in range(int(d / 0.045)): add(hat(), t0 + i * 0.045 + rng.random() * 0.02, g * (0.4 + 0.6 * rng.random()))
def steps(t0, n=5, g=0.2, dt=0.11):
    for i in range(n): add(thud(0.05), t0 + i * dt, g)
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
# 0: clock blips, bag thumps down, cat hops up
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
tb = S(0) + ct(0, "One") - 0.1
add(thud(0.3), tb + 0.28, 0.9); crinkle(tb + 0.25, 0.5, 0.35)
tw = S(0) + ct(0, "won't") - 0.3
add(whoosh(0.3), tw - 0.35, 0.35); add(thud(0.15), tw + 0.1, 0.5); add(pop(), S(0) + ct(0, "back.") - 0.1, 0.35)
# 1: dive, rustling, head pops out
td = S(1) + ct(1, "dive") - 0.05
add(whoosh(0.4), td - 0.05, 0.6); add(thud(0.2), td + 0.35, 0.6); crinkle(td + 0.35, 0.7, 0.55); add(pop(), td + 1.0, 0.5)
# 2: lift, flip, SPLAT, groceries rain
tp = S(2) + ct(2, "pours") - 0.2; to = S(2) + ct(2, "out!"); tW = S(2) + ct(2, "With") - 0.05
add(whoosh(0.35), tp - 0.35, 0.5); crinkle(tp, 0.5, 0.35); add(thud(0.3), to + 0.2, 1.0); add(squeak(), to + 0.22, 0.2)
for i in range(7): add(thud(0.1), tW + 0.38 + i * 0.055, 0.45)
add(pluck(330, 0.2), tW + 0.3, 0.3); add(pluck(247, 0.2), tW + 0.42, 0.3)
# 3: hop in, crinkle, sigh
tc = S(3) + ct(3, "climb") - 0.05
add(whoosh(0.35), tc - 0.1, 0.45); add(thud(0.2), tc + 0.35, 0.55); crinkle(tc + 0.35, 0.8, 0.45); add(pluck(196, 0.5), tc + 0.65, 0.3)
# 4: yank, FWAP, drawer out, SLAM
tf = S(4) + ct(4, "folds") - 0.25; tc = S(4) + ct(4, "flat!") - 0.02; tI = S(4) + ct(4, "Into") - 0.1; ts = S(4) + ct(4, "drawer!") + 0.2
add(whoosh(0.3), tf - 0.2, 0.5); crinkle(tc - 0.3, 0.45, 0.6); add(thud(0.12), tc, 1.0)
add(whoosh(0.3), tI - 0.05, 0.4); add(boom(), ts + 0.06, 0.45); add(thud(0.3), ts + 0.06, 1.0)
# 5: scrape x4, hop, crinkle
to = S(5) + ct(5, "open") - 0.1; ti = S(5) + ct(5, "drawer.") + 0.35
for i in range(4): add(whoosh(0.14), to + i * 0.175, 0.65); add(thud(0.05), to + i * 0.175 + 0.1, 0.25)
add(whoosh(0.3), ti, 0.35); add(thud(0.2), ti + 0.35, 0.6); crinkle(ti + 0.35, 0.7, 0.5); ping(ti + 0.5, (784, 988, 1175), 0.18)
# 6: CLICK, rattle
tk = S(6) + ct(6, "lock") + 0.12
add(whoosh(0.35), tk - 0.4, 0.45); add(thud(0.1), tk, 0.9); add(pop(), tk + 0.02, 0.6); add(crash()[:1800], tk, 0.25)
for i in range(9): add(thud(0.05), tk + 0.65 + i * 0.112, 0.4); add(hat(), tk + 0.68 + i * 0.112, 0.4)
# 7: tunnel lands, cha-ching on 35
add(thud(0.2), S(7) + 0.45, 0.6); crinkle(S(7) + 0.45, 0.7, 0.35); ping(S(7) + ct(7, "35"))
# 8: sniff, steps, hop into the backpack
for i in range(3): add(hat(), S(8) + 0.45 + i * 0.22, 0.3)
ta = S(8) + ct(8, "and") - 0.05; tb = S(8) + ct(8, "backpack.") - 0.1
steps(ta, 4); add(whoosh(0.3), tb - 0.1, 0.45); add(thud(0.2), tb + 0.25, 0.7); add(boom(), tb + 0.5, 0.2)
# 9: tug squeaks, he gives up, purr
tb = S(9) + ct(9, "back.")
for i in range(3): add(squeak(), S(9) + 0.05 + i * 0.26, 0.15)
add(purr(1.6), tb, 0.5); add(pluck(196, 0.5), tb + 0.1, 0.25)

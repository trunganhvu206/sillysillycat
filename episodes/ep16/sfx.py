def crinkle(t0, d=0.6, g=0.3):
    for i in range(int(d / 0.045)): add(hat(), t0 + i * 0.045 + rng.random() * 0.02, g * (0.4 + 0.6 * rng.random()))
def steps(t0, n=5, g=0.2, dt=0.11):
    for i in range(n): add(thud(0.05), t0 + i * dt, g)
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
# 0: clock blips, paper crinkle, cat trots in and plops down
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
crinkle(S(0) + ct(0, "He's"), 0.9, 0.2)
steps(S(0) + ct(0, "won't") - 0.5, 6)
add(pop(), S(0) + ct(0, "finish.") - 0.05, 0.35)
# 1: hop, plop on the paper, crinkle
ts = S(1) + ct(1, "sit") - 0.05
add(whoosh(0.3), ts - 0.25, 0.35); add(thud(0.2), ts + 0.15, 0.6); crinkle(ts + 0.15, 1.2, 0.35)
# 2: wrapping fwips, ping when done
tm = S(2) + ct(2, "wraps"); tt = S(2) + ct(2, "too!") + 0.1
for i in range(4): add(whoosh(0.2), tm + i * 0.17, 0.6)
crinkle(tm, 0.8, 0.4); ping(tt, (784, 988, 1175, 1568)); crinkle(tt + 0.6, 0.6, 0.25)
# 3: runs off, tape unrolling
ts = S(3) + ct(3, "steal")
steps(ts, 9, 0.2, 0.1)
for i in range(5): add(whoosh(0.16), ts + i * 0.18, 0.55)
add(pop(), ts + 1.1, 0.35)
# 4: CHK-CHK, boom on "Fully loaded"
tm = S(4) + ct(4, "gun!") - 0.1
add(whoosh(0.3), tm - 0.35, 0.5)
for k in (0, 0.14): add(thud(0.08), tm + k, 0.9); add(crash()[:2400], tm + k, 0.25)
tF = S(4) + ct(4, "Fully") - 0.05
add(boom(), tF, 0.6); add(pop(), tm + 0.1, 0.3)
# 5: pounce and ribbon fight
ta = S(5) + ct(5, "attack") - 0.05
add(whoosh(0.35), ta - 0.2, 0.45)
for i in range(11): add(thud(0.07), ta + 0.2 + i * 0.12, 0.4); add(hat(), ta + 0.25 + i * 0.12, 0.4)
for i in range(3): add(squeak(), ta + 0.3 + i * 0.45, 0.18)
# 6: tying squeaks, bow pops
tm = S(6) + ct(6, "ties")
for i in range(3): add(squeak(), tm + i * 0.22, 0.2)
th = S(6) + ct(6, "head!") + 0.05
add(pop(), th, 0.5); ping(th + 0.05, (988, 1245, 1480, 1976))
# 7: fish flops, cha-ching on 40
for i in range(8): add(thud(0.06), S(7) + 0.5 + i * 0.35, 0.35)
ping(S(7) + ct(7, "40"))
# 8: sniff sniff, steps, plop, crinkle; fish keeps flopping
for i in range(3): add(hat(), S(8) + 0.5 + i * 0.22, 0.3)
for i in range(9): add(thud(0.05), S(8) + 0.1 + i * 0.35, 0.18)
ta = S(8) + ct(8, "and") - 0.1
steps(ta, 5); add(thud(0.2), ta + 0.65, 0.6); crinkle(ta + 0.65, 1.0, 0.35)
add(pluck(196, 0.5), S(8) + ct(8, "paper.") + 0.4, 0.3)
# 9: purr, fish
add(purr(1.7), S(9) + ct(9, "finish."), 0.5)
for i in range(7): add(thud(0.05), S(9) + 0.1 + i * 0.35, 0.15)

def coo(t0, g=0.4, f=330):
    for k, (d, m) in enumerate([(0.16, 1.0), (0.42, 1.18)]):
        n = int(d * SR); t = np.arange(n) / SR; fr = f * m * (1 + 0.05 * np.sin(2 * np.pi * 22 * t)); x = np.sin(2 * np.pi * np.cumsum(fr) / SR) + 0.25 * np.sin(4 * np.pi * np.cumsum(fr) / SR)
        add(x * np.sin(np.pi * t / d) ** 0.7, t0 + k * 0.19, g)
def ek(t0, d, g=0.3, f=620, rate=9.5, up=0.0):  # cat chatter: short nasal bursts
    i = 0; t = 0.0
    while t < d:
        L = 0.065; n = int(L * SR); tt = np.arange(n) / SR; fr = f * (1 + up * t / d) * (1.25 - 2.5 * tt) * (1 + 0.06 * (i % 3))
        ph = np.cumsum(fr) / SR; x = sum(np.sin(2 * np.pi * h * ph) * a for h, a in ((1, 0.5), (2, 1.0), (3, 0.8), (4, 0.5), (5, 0.3)))
        add(x * np.sin(np.pi * tt / L) * (0.7 + 0.3 * (i % 2)), t0 + t, g * 0.55); t += 1 / rate; i += 1
def flaps(t0, n=7, dt=0.1, g=0.5):
    for i in range(n): add(whoosh(0.1), t0 + i * dt, g); add(thud(0.04), t0 + i * dt, g * 0.3)
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
# 0: clock blips, pigeon lands, coo
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
tp = S(0) + ct(0, "One") - 0.1
flaps(tp - 0.1, 4, 0.09, 0.4); add(boom(), tp + 0.28, 0.5); add(thud(0.3), tp + 0.28, 0.9)
coo(S(0) + ct(0, "won't") + 0.28, 0.3); add(pluck(196, 0.6), S(0) + ct(0, "you.") - 0.1, 0.3)
# 1: chatter, coo
ts = S(1) + ct(1, "scream"); ek(ts, TL[1]["dur"] - ct(1, "scream") - 0.15, 0.3); coo(ts + 1.05, 0.5)
# 2: curtain swish
ek(S(2), 0.35, 0.25); ts = S(2) + ct(2, "shuts"); add(whoosh(0.4), ts, 1.0); add(whoosh(0.25), ts + 0.1, 0.8)
for i in range(6): add(hat(), ts + 0.03 + i * 0.04, 0.5)
add(thud(0.15), ts + 0.33, 0.7)
# 3: wiggle, POP
tk = S(3) + ct(3, "stick"); tc = S(3) + ct(3, "head")
for i in range(4): add(whoosh(0.1), tk + i * 0.1, 0.4)
add(pop(), tc + 0.14, 1.0); add(thud(0.1), tc + 0.14, 0.5); ping(tc + 0.65, (784, 988), 0.15)
# 4: pegs
tc = S(4) + ct(4, "clips") - 0.1
for i in range(7): add(thud(0.05), tc + 0.08 + i * 0.14, 0.7); add(hat(), tc + 0.08 + i * 0.14, 0.9); add(pluck(900 + i * 70, 0.06), tc + 0.08 + i * 0.14, 0.2)
add(thud(0.15), S(4) + ct(4, "Around") - 0.08, 0.8); add(pop(), S(4) + ct(4, "Around") - 0.08, 0.5); coo(S(4) + ct(4, "face!") + 0.5, 0.45)
# 5: much louder chatter + rattling pegs
ts = S(5) + ct(5, "louder."); d = TL[5]["dur"] - ct(5, "louder.") - 0.02
ek(ts, d, 0.5, 700, 12, 0.5); ek(ts + 0.03, d, 0.3, 930, 12, 0.5)
for i in range(int(d / 0.07)): add(hat(), ts + i * 0.07, 0.3)
# 6: curtains open, window slides + slam, pigeon takes off
tf = S(6) + ct(6, "f***ing") - 0.05; to = S(6) + ct(6, "window!") - 0.2; tl = S(6) + ct(6, "pigeon") - 0.15
add(whoosh(0.35), tf, 0.9)
for i in range(5): add(hat(), tf + 0.2 + i * 0.07, 0.5)
add(whoosh(0.25), to, 0.7); add(boom(), to + 0.22, 0.4); add(thud(0.3), to + 0.22, 1.0)
flaps(tl + 0.05, 8, 0.09, 0.65); add(pluck(262, 0.4), S(6) + ct(6, "leaves.") + 0.5, 0.3); add(pluck(196, 0.6), S(6) + ct(6, "leaves.") + 0.72, 0.3)
# 7: suction cups, cha-ching
for i in range(2): add(pop(), S(7) + 0.48 + i * 0.12, 0.8)
ping(S(7) + ct(7, "50"))
# 8: sniff, hop, plop in the box
for i in range(3): add(hat(), S(8) + 0.25 + i * 0.22, 0.3)
tb = S(8) + ct(8, "box.") - 0.12
add(whoosh(0.35), tb - 0.4, 0.45); add(thud(0.2), tb + 0.1, 0.8)
for i in range(6): add(hat(), tb + 0.1 + i * 0.04, 0.4)
# 9: flaps in, PLOP, coo
tp = S(9) + ct(9, "pigeon") - 0.1; tl = S(9) + ct(9, "takes") + 0.1
flaps(tp, 7, 0.1, 0.6); add(thud(0.3), tl, 1.0); add(squeak(), tl + 0.03, 0.2); coo(tl + 0.65, 0.5)
# 10: coo, sting
coo(S(10) + 0.9, 0.45); add(pluck(196, 0.6), S(10) + ct(10, "you."), 0.3); ping(S(10) + ct(10, "you.") + 0.1, (392, 330, 262), 0.2); coo(S(10) + 1.95, 0.35)

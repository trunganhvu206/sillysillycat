def click(t0, g=0.35, f=2400):
    add(pluck(f, 0.03), t0, g); add(hat(), t0, g * 0.8)
def clicks(t0, d, rate=11, g=0.3):
    i = 0
    while i / rate < d: click(t0 + i / rate, g * (0.7 + 0.3 * (i % 2)), 2000 + (i % 3) * 350); i += 1
def pew(t0, g=0.18):
    n = int(0.12 * SR); tt = np.arange(n) / SR; f = 1800 - 9000 * tt
    add(np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * np.exp(-tt * 18), t0, g)
def pews(t0, d, rate=6, g=0.15):
    i = 0
    while i / rate < d: pew(t0 + i / rate, g); i += 1
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
def powerdown(t0, g=0.35):
    n = int(0.5 * SR); tt = np.arange(n) / SR; f = 900 * np.exp(-tt * 6) + 60
    add(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 4), t0, g)
# 0: clock blips, game pews, stare
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
tg = S(0) + ct(0, "gaming.") - 0.1; pews(tg, 1.0); clicks(tg, 1.0, 9, 0.2)
add(pluck(196, 0.6), S(0) + ct(0, "win.") - 0.1, 0.3)
# 1: hop onto the TV stand, plop
tv_ = S(1) + ct(1, "TV."); add(whoosh(0.3), tv_ - 0.35, 0.5); add(thud(0.2), tv_, 0.8); pews(S(1) + 0.1, 1.0, 5, 0.1)
# 2: lean + keeps shooting
add(whoosh(0.3), S(2) + ct(2, "f***ing") + 0.2, 0.6); clicks(S(2) + ct(2, "f***ing") + 0.3, 2.4, 14, 0.3); pews(S(2) + ct(2, "Still"), 1.6, 8, 0.2)
# 3: hop into the lap, flop
tc = S(3) + ct(3, "controller."); add(whoosh(0.3), tc - 0.35, 0.5); add(thud(0.25), tc, 0.9); add(boom(), tc, 0.25)
# 4: buttons pressed through the belly
tp = S(4) + ct(4, "f***ing"); clicks(tp, TL[4]["dur"] - ct(4, "f***ing") - 0.2, 15, 0.4)
for i in range(6): add(squeak(), tp + 0.3 + i * 0.35, 0.12)
pews(tp + 1.3, 1.4, 7, 0.15)
# 5: tug, pop, TV off
tq = S(5) + ct(5, "plug.") + 0.05
for i in range(3): add(thud(0.05), S(5) + ct(5, "pull") + i * 0.15, 0.4)
add(pop(), tq, 0.9); powerdown(tq + 0.02); add(pluck(165, 0.5), tq + 0.5, 0.3)
# 6: handheld boots up, beeps
th = S(6) + ct(6, "handheld!"); ping(th - 0.2, (1047, 1568, 2093), 0.25)
for i in range(8): add(pluck(1200 + (i % 3) * 300, 0.06), th + 0.2 + i * 0.18, 0.15)
add(pluck(165, 0.5), th + 0.7, 0.3)
# 7: tablet clack, cha-ching
add(whoosh(0.25), S(7) + 0.1, 0.5); add(thud(0.15), S(7) + 0.4, 0.8); click(S(7) + 0.4, 0.5, 1200)
ping(S(7) + ct(7, "45"))
# 8: sniff, hop, plop on the console, purr
for i in range(3): add(hat(), S(8) + 0.25 + i * 0.22, 0.3)
tb = S(8) + ct(8, "console.") - 0.15; add(whoosh(0.35), tb - 0.4, 0.45); add(thud(0.2), tb, 0.8)
add(purr(1.2), tb + 0.4, 0.25)
# 9: butt wiggle, click, power down, panic
tpw = S(9) + ct(9, "power") + 0.1; click(tpw, 0.8, 1500); powerdown(tpw + 0.03, 0.45)
ta = S(9) + ct(9, "And") - 0.1; add(whoosh(0.4), ta, 0.6)
add(pluck(330, 0.2), S(9) + ct(9, "save!") + 0.2, 0.3); add(pluck(311, 0.4), S(9) + ct(9, "save!") + 0.4, 0.3)
# 10: game over jingle, loop
tgo = S(10) + ct(10, "Game"); ping(tgo, (784, 659, 523, 392), 0.22)
add(pluck(196, 0.6), S(10) + ct(10, "win."), 0.3); add(purr(1.5), S(10) + ct(10, "win.") + 0.2, 0.2)

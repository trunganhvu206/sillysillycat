def click(t0, g=0.35, f=2400):
    add(pluck(f, 0.03), t0, g); add(hat(), t0, g * 0.8)
def clicks(t0, d, rate=11, g=0.3):
    i = 0
    while i / rate < d: click(t0 + i / rate, g * (0.7 + 0.3 * (i % 2)), 2000 + (i % 3) * 350); i += 1
def ping(t0, fs=(1319, 1568, 2093), g=0.22):
    for i, f in enumerate(fs): add(pluck(f, 0.3), t0 + i * 0.08, g)
# 0: clock blips, puzzle clicks, stare
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
clicks(S(0) + ct(0, "1000") - 0.1, 1.2, 4, 0.25)
add(pluck(196, 0.6), S(0) + ct(0, "one.") - 0.1, 0.3)
# 1: tap tap tap, swat
tb = S(1) + ct(1, "bat")
for i in range(3): add(thud(0.04), tb + i * 0.25, 0.35); click(tb + i * 0.25, 0.2, 1800)
tt = S(1) + ct(1, "table.") - 0.05; add(whoosh(0.3), tt, 0.9); click(tt + 0.02, 0.5, 2600)
# 2: arm whoosh, catch
add(whoosh(0.25), S(2) + ct(2, "catches") - 0.05, 0.9); add(thud(0.08), S(2) + ct(2, "catches") + 0.15, 0.9); add(pop(), S(2) + ct(2, "catches") + 0.15, 0.5)
click(S(2) + TL[2]["dur"] - 1.0, 0.5)
# 3: hop, flop
tw = S(3) + ct(3, "whole"); add(whoosh(0.3), tw - 0.35, 0.5); add(thud(0.3), tw, 1.0); add(boom(), tw, 0.3)
for i in range(5): click(tw + 0.05 + i * 0.05, 0.25, 1500 + i * 200)
# 4: speed-clicking around the cat
tb = S(4) + ct(4, "f***ing"); clicks(tb, TL[4]["dur"] - ct(4, "f***ing") - 0.55, 16, 0.35)
ping(S(4) + TL[4]["dur"] - 0.45, (1568, 2093), 0.15)
# 5: yoink, hop off, zoom
add(pop(), S(5) + ct(5, "grab") + 0.05, 0.6); tr = S(5) + ct(5, "run.") - 0.2
add(thud(0.15), tr + 0.45, 0.7); add(whoosh(0.5), tr + 0.5, 1.0)
for i in range(6): add(thud(0.03), tr + 0.5 + i * 0.06, 0.3)
# 6: glass lid clunk, bonk
add(whoosh(0.4), S(6) + ct(6, "puts") - 0.1, 0.5); tl = S(6) + ct(6, "lid") + 0.05
add(thud(0.12), tl, 0.8); ping(tl + 0.01, (2637, 3136), 0.18)
ti = S(6) + ct(6, "it!") + 0.05; add(thud(0.2), ti, 1.0); add(pluck(3136, 0.25), ti, 0.25); add(pluck(165, 0.5), ti + 0.5, 0.3)
# 7: tray clack, cha-ching
add(whoosh(0.25), S(7) + 0.1, 0.5); add(thud(0.15), S(7) + 0.4, 0.8); click(S(7) + 0.4, 0.5, 1200)
ping(S(7) + ct(7, "30"))
# 8: sniff, hop, plop in the box
for i in range(3): add(hat(), S(8) + 0.25 + i * 0.22, 0.3)
tb = S(8) + ct(8, "box.") - 0.15; add(whoosh(0.35), tb - 0.4, 0.45); add(thud(0.2), tb, 0.8)
for i in range(6): add(hat(), tb + i * 0.04, 0.4)
# 9: ding for 999, chair scrape, panic
ping(S(9) + 0.1, (1047, 1319, 1568), 0.2)
ta = S(9) + ct(9, "And") - 0.1; add(whoosh(0.4), ta, 0.6); add(thud(0.25), ta + 0.3, 0.6)
add(pluck(330, 0.2), S(9) + ct(9, "last") + 0.3, 0.3); add(pluck(311, 0.4), S(9) + ct(9, "last") + 0.5, 0.3)
# 10: reveal sting, loop
tk = S(10) + ct(10, "back.") - 0.15; ping(tk, (784, 988, 1175), 0.2)
add(pluck(196, 0.6), S(10) + ct(10, "one."), 0.3); ping(S(10) + ct(10, "one.") + 0.1, (392, 330, 262), 0.2)

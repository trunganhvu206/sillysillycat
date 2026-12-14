def scritch(t0, n=8, g=0.35):
    for i in range(n): add(hat(), t0 + i * 0.11, g); add(hat(), t0 + i * 0.11 + 0.04, g * 0.6)
# 0: clock blips, sparkle on the couch, hunting wiggle on "scratch"
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
tH = S(0) + ct(0, "His")
for i, f in enumerate([784, 988, 1175]): add(pluck(f, 0.25), tH + i * 0.1, 0.18)
for i in range(4): add(thud(0.05), S(0) + ct(0, "won't") - 0.2 + i * 0.13, 0.18)
tw = S(0) + ct(0, "you")
for i in range(5): add(hat(), tw + 0.5 + i * 0.09, 0.3)
# 1: paw steps, scratching
for i in range(4): add(thud(0.05), S(1) + 0.05 + i * 0.12, 0.18)
scritch(S(1) + ct(1, "scratch"), 12)
# 2: post lands THUNK, shock pop
tm = S(2) + ct(2, "f***ing") + 0.05
add(whoosh(0.4), tm, 0.4); add(pop(), tm + 0.2, 0.3)
tp = S(2) + ct(2, "post!") - 0.15
add(thud(0.35), tp, 0.9); add(boom(), tp, 0.25)
add(pluck(1047, 0.2), S(2) + ct(2, "Right"), 0.2)
# 3: scratching right next to the post, his gasp
scritch(S(3) + ct(3, "scratch"), 14)
add(pop(), S(3) + ct(3, "post."), 0.35)
# 4: tape ripping (noise bursts), shock, paw sticks + stretchy squeak
tm = S(4) + ct(4, "f***ing") + 0.05
for i in range(4): add(whoosh(0.18), tm + i * 0.22, 0.6)
tS = S(4) + ct(4, "Sticky")
add(thud(0.08), tS, 0.3)
for i in range(3): add(squeak(), tS + 0.5 + i * 0.3, 0.22)
# 5: angry steps, scratching the other arm
for i in range(5): add(thud(0.05), S(5) + 0.05 + i * 0.11, 0.2)
scritch(S(5) + ct(5, "other"), 12)
# 6: footsteps, spray psst psst, ACHOO
for i in range(3): add(thud(0.05), S(6) + 0.05 + i * 0.13, 0.2)
tm = S(6) + ct(6, "f***ing") + 0.05
for i in range(3): add(trickle(0.18), tm + i * 0.25, 0.5)
tw = S(6) + ct(6, "With")
add(whoosh(0.3), tw, 0.5); add(pop(), tw + 0.1, 0.5); add(thud(0.15), tw + 0.3, 0.4)
# 7: tree pops in, cha-ching on 300
add(whoosh(0.3), S(7) + 0.1, 0.4); add(thud(0.15), S(7) + 0.45, 0.4)
t3 = S(7) + ct(7, "300")
for i, f in enumerate([1319, 1568, 2093]): add(pluck(f, 0.3), t3 + i * 0.08, 0.25)
# 8: sniff sniff, hop into the box, cardboard scratching
for i in range(3): add(hat(), S(8) + 0.6 + i * 0.25, 0.25)
ta = S(8) + ct(8, "and") - 0.15
add(whoosh(0.35), ta, 0.4); add(thud(0.15), ta + 0.4, 0.45)
scritch(ta + 0.45, 14, 0.45)
add(pop(), S(8) + ct(8, "box."), 0.3)
# 9: hunting wiggle again
th = S(9) + ct(9, "his")
for i in range(6): add(hat(), th - 0.2 + i * 0.09, 0.3)

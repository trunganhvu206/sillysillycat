# 0: paw steps onto the table, sparkle on "plant.", hunting wiggle
for i in range(3): add(thud(0.06), S(0) + 0.1 + i * 0.22, 0.2)
tp = S(0) + ct(0, "plant.") - 0.1
for i, f in enumerate([1047, 1319, 1568, 2093]): add(pluck(f, 0.25), tp + i * 0.07, 0.18)
tw = S(0) + ct(0, "won't")
for i in range(5): add(hat(), tw + 0.1 + i * 0.09, 0.3)
# 1: lunge, CHOMP, munching
tb = S(1) + ct(1, "bite") + 0.05
add(whoosh(0.2), tb - 0.15, 0.35); add(pop(), tb + 0.05, 0.5); add(thud(0.08), tb + 0.05, 0.4)
for i in range(4): add(thud(0.05), tb + 0.25 + i * 0.17, 0.25)
# 2: plant whooshes up to the shelf, clunk, shock boom
tm = S(2) + ct(2, "f***ing") + 0.05
add(whoosh(0.5), tm - 0.15, 0.45); add(thud(0.15), tm + 0.45, 0.45); add(boom(), tm + 0.1, 0.25)
# 3: hop, scrabble claws, pull up, happy notes
tj = S(3) + ct(3, "climb") - 0.1
add(whoosh(0.3), tj, 0.4)
for i in range(6): add(hat(), tj + 0.3 + i * 0.05, 0.45)
add(thud(0.15), tj + 0.75, 0.4)
for i, f in enumerate([523, 659, 784]): add(pluck(f, 0.3), tj + 0.85 + i * 0.12, 0.22)
# 4: plant swoops to the ceiling, hook clink, paw swipes, boom
tm = S(4) + ct(4, "f***ing") + 0.05
add(whoosh(0.6), tm - 0.2, 0.45); add(pluck(2637, 0.15), tm + 0.45, 0.25); add(pluck(3136, 0.15), tm + 0.5, 0.2)
for i in range(3): add(whoosh(0.12), tm + 0.1 + i * 0.2, 0.2)
add(boom(), tm + 0.35, 0.25)
# 5: crouch wiggle, slow-motion leap (long low whoosh)
tj = S(5) + ct(5, "leap") - 0.05
add(whoosh(1.4), tj, 0.5); add(boom(), tj + 0.05, 0.15)
# 6: catch thud, GOTCHA boom, football whistle + running steps
tm = S(6) + ct(6, "f***ing") + 0.05
add(thud(0.2), tm, 0.6); add(pop(), tm + 0.02, 0.4); add(boom(), tm, 0.25)
tf = S(6) + ct(6, "football!")
for i, f in enumerate([2093, 2349]): add(pluck(f, 0.35), tf + i * 0.05, 0.25)
for i in range(4): add(thud(0.07), tf + 0.2 + i * 0.25, 0.3)
# 7: pot pops in, sparkle on "Cat grass!"
add(pop(), S(7) + 0.15, 0.4)
tc = S(7) + ct(7, "Cat") - 0.05
for i, f in enumerate([784, 988, 1175, 1568]): add(pluck(f, 0.25), tc + i * 0.08, 0.2)
# 8: sniff sniff, footsteps walking away, sad two notes (him)
for i in range(4): add(hat(), S(8) + 0.5 + i * 0.15, 0.25)
ta = S(8) + ct(8, "and")
for i in range(4): add(thud(0.06), ta + 0.35 + i * 0.25, 0.2)
for i, f in enumerate([392, 311]): add(pluck(f, 0.35), ta + 0.6 + i * 0.25, 0.2)
# 9: hunting wiggle under the hanging plant
tp = S(9) + ct(9, "his")
for i in range(5): add(hat(), tp + 0.05 + i * 0.09, 0.3)
add(boom(), tp + 0.4, 0.15)

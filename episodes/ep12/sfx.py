# 0: footsteps in, happy chime on "warm", finger-wag tuts
for i in range(3): add(thud(0.08), S(0) + 0.1 + i * 0.22, 0.25)
for i, f in enumerate([523, 659, 784]): add(pluck(f, 0.3), S(0) + ct(0, "Fresh") + i * 0.12, 0.25)
tw = S(0) + ct(0, "won't") - 0.3
for i in range(3): add(thud(0.07), tw + i * 0.1, 0.25)
add(boom(), tw + 0.35, 0.2)
for i, f in enumerate([392, 330]): add(pluck(f, 0.25), tw + 0.9 + i * 0.15, 0.2)
# 1: jump, soft floof landing, purr
tj = S(1) + ct(1, "jump") - 0.05
add(whoosh(0.4), tj, 0.45); add(thud(0.25), tj + 0.4, 0.35); add(purr(1.2), tj + 0.6, 0.12)
# 2: basket tipped, cat tumbles, bonk, shock boom
tm = S(2) + ct(2, "f***ing") + 0.05
add(whoosh(0.35), tm - 0.25, 0.4); add(boom(), tm + 0.05, 0.25)
add(thud(0.12), tm + 0.35, 0.4); add(thud(0.2), tm + 0.6, 0.6); add(pop(), tm + 0.62, 0.35)
add(thud(0.15), tm + 1.25, 0.4)
# 3: hop onto the bed, purr on the warm shirt
tj = S(3) + ct(3, "lie") - 0.2
add(whoosh(0.35), tj, 0.4); add(thud(0.15), tj + 0.4, 0.4); add(purr(1.4), tj + 0.6, 0.12)
# 4: fabric flaps fold (two whooshes), boom
tm = S(4) + ct(4, "f***ing") + 0.05
add(whoosh(0.2), tm - 0.15, 0.4); add(whoosh(0.2), tm + 0.05, 0.4); add(pop(), tm + 0.3, 0.3); add(boom(), tm + 0.3, 0.25)
# 5: hop onto the pile, squish
tj = S(5) + ct(5, "sit") - 0.15
add(whoosh(0.35), tj, 0.4); add(thud(0.2), tj + 0.4, 0.35)
for i, f in enumerate([330, 392]): add(pluck(f, 0.2), tj + 0.45 + i * 0.1, 0.2)
# 6: lint roller rrrip, slide, flop, boom
tm = S(6) + ct(6, "f***ing") + 0.05
for i in range(5): add(hat(), tm - 0.2 + i * 0.15, 0.45)
add(boom(), tm, 0.25); add(whoosh(0.3), tm + 0.25, 0.4); add(thud(0.2), tm + 0.65, 0.55)
# 7: footsteps walking away, sad two notes
for i in range(6): add(thud(0.08), S(7) + 0.1 + i * 0.32, 0.25)
for i, f in enumerate([392, 311]): add(pluck(f, 0.35), S(7) + 1.2 + i * 0.25, 0.2)
# 8: sparkle on "black pants"
tp = S(8) + ct(8, "black") - 0.1
for i, f in enumerate([1047, 1319, 1568, 2093]): add(pluck(f, 0.25), tp + i * 0.07, 0.18)
# 9: rolling wiggle swishes, facepalm slap, boom
for i in range(6): add(whoosh(0.12), S(9) + 0.1 + i * 0.3, 0.2)
tm = S(9) + ct(9, "f***ing")
add(thud(0.1), tm + 0.2, 0.5); add(hat(), tm + 0.2, 0.6); add(boom(), tm + 0.1, 0.25)
# 10: soft purr, sleepy
add(purr(2.6), S(10) + 0.1, 0.12)

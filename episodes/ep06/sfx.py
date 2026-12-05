# 0: butt wiggle before the pounce
for i in range(4): add(hat(), S(0) + 1.2 + i * 0.3, 0.6)
# 1: pounce, face-plant, the dot zips away
add(whoosh(0.4), S(1) + 0.3, 0.5); add(thud(0.25), S(1) + 0.75, 0.7); add(squeak(), S(1) + 0.5, 0.35); add(pop(), S(1) + 0.95, 0.5)
# 2: claws up the curtain
for i in range(12): add(hat(), S(2) + 0.15 + i * 0.14, 1.1)
# 3: the dot jumps to the ceiling
add(squeak(), S(3) + ct(3, "f***ing") + 0.1, 0.4); add(pop(), S(3) + ct(3, "f***ing") + 0.25, 0.5); add(boom(), S(3) + ct(3, "ceiling!") + 0.1, 0.45)
# 4: launch off the bookshelf
add(whoosh(0.7), S(4) + ct(4, "launch") + 0.1, 0.6)
# 5: the dot drops onto his face, the cat lands on it
add(squeak(), S(5) + ct(5, "f***ing") + 0.1, 0.4); add(whoosh(0.5), S(5) + 0.2, 0.4); add(thud(0.3), S(5) + ct(5, "face!") + 0.1, 0.8)
# 6: swipes
for i in range(6): add(whoosh(0.15), S(6) + 0.1 + i * 0.3, 0.6); add(hat(), S(6) + 0.18 + i * 0.3, 1.0)
# 7: laser hits the blanket, the cat pins it
add(thud(0.15), S(7) + ct(7, "drops") + 0.5, 0.6); add(whoosh(0.35), S(7) + ct(7, "You") - 0.15, 0.4); add(pop(), S(7) + ct(7, "You") + 0.25, 0.6)
# 8: smug purr
add(purr(2.2), S(8) + 0.2, 0.45)
# 9: dot on your head, second laser
add(pop(), S(9) + ct(9, "f***ing") + 0.05, 0.7); add(boom(), S(9) + ct(9, "He") - 0.1, 0.55)
# 10: spinning after it
for i in range(5): add(whoosh(0.3), S(10) + 0.1 + i * 0.45, 0.4)

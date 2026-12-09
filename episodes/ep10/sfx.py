# 0: clothes flopping into the suitcase
for i in range(3): add(thud(0.15), S(0) + 0.6 + i * 0.7, 0.25)
add(thud(0.18), S(0) + ct(0, "He's") + 0.2, 0.4)
# 1: jump into the suitcase
tj = S(1) + ct(1, "sit") - 0.05
add(whoosh(0.4), tj, 0.5); add(thud(0.2), tj + 0.45, 0.6)
# 2: clothes dropped in around you, one by one
tm = S(2) + ct(2, "f***ing") + 0.05
for i in range(5): add(pop(), tm - 0.25 + i * 0.28 + 0.2, 0.35); add(thud(0.12), tm - 0.25 + i * 0.28 + 0.22, 0.3)
add(boom(), tm + 0.35, 0.2)
# 3: three socks yoinked out
tp = S(3) + ct(3, "pull") - 0.05
for n in range(3): add(whoosh(0.25), tp + n * 0.42, 0.5); add(pluck(880 + n * 220, 0.12), tp + n * 0.42 + 0.05, 0.2); add(thud(0.1), tp + n * 0.42 + 0.45, 0.25)
# 4: lid slams, long zipper, muffled bumps
tm = S(4) + ct(4, "f***ing") + 0.05
add(whoosh(0.4), tm - 0.15, 0.5); add(thud(0.3), tm + 0.35, 0.8)
for i in range(22): add(hat(), tm + 0.4 + i * 0.035, 0.9)
for i in range(3): add(thud(0.12), tm + 1.2 + i * 0.25, 0.35)
# 5: hop onto the passport
tl = S(5) + ct(5, "lie") - 0.05
add(whoosh(0.25), tl, 0.3); add(thud(0.12), tl + 0.35, 0.4)
# 6: phone ding
tm = S(6) + ct(6, "f***ing") + 0.05
for i, f in enumerate([1318, 1760]): add(pluck(f, 0.3), tm + 0.3 + i * 0.12, 0.25)
add(boom(), tm + 0.4, 0.25)
# 7: suitcase wheels rolling away, footsteps
for i in range(14): add(hat(), S(7) + 0.1 + i * 0.11, 0.5)
for i in range(4): add(thud(0.1), S(7) + 0.15 + i * 0.4, 0.3)
# 8: footsteps back in, happy plucks
for i in range(3): add(thud(0.1), S(8) + ct(8, "he's") - 0.4 + i * 0.3, 0.3)
for i in range(4): add(pluck([523, 659, 784, 1046][i], 0.25), S(8) + ct(8, "he's") + i * 0.15, 0.16)
# 9: sad drop + boom
tm = S(9) + ct(9, "f***ing")
for i, f in enumerate([392, 370, 349, 311]): add(pluck(f, 0.3), tm + 0.1 + i * 0.22, 0.2)
add(boom(), tm + 0.1, 0.3)
# 10: soft purr while asleep in his shirt
add(purr(2.4), S(10) + 0.1, 0.12)

# 0: tree lights twinkle (soft plucks), human steps in
for i in range(6): add(pluck([523, 659, 784, 659, 523, 784][i], 0.25), S(0) + 0.2 + i * 0.3, 0.18)
add(whoosh(0.3), S(0) + ct(0, "He") - 0.15, 0.35)
# 1: swat, bauble bounces and rolls
tb = S(1) + ct(1, "bat") + 0.15
add(whoosh(0.15), tb - 0.05, 0.5); add(pop(), tb + 0.02, 0.7)
for i, g in enumerate([0.6, 0.4, 0.25]): add(pop(), tb + 0.45 + i * 0.22, g)
# 2: baubles fly up high
tm = S(2) + ct(2, "f***ing") + 0.05
for i in range(8): add(pluck(392 * (1 + i * 0.12), 0.15), tm + i * 0.09, 0.25)
add(whoosh(0.6), tm, 0.4)
# 3: climbing, branches rustle
for i in range(16): add(hat(), S(3) + 0.15 + i * 0.1, 0.9)
add(whoosh(1.2), S(3) + 0.2, 0.25)
# 4: tinfoil crinkle, cat slides down
tm = S(4) + ct(4, "f***ing") + 0.05
for i in range(18): add(hat(), tm + i * 0.035, 1.1)
add(whoosh(0.4), tm + 0.35, 0.6); add(thud(0.25), tm + 0.75, 0.8)
# 5: chewing, then the zap and blinking lights
for i in range(6): add(pop(), S(5) + 0.4 + i * 0.13, 0.3)
tz = S(5) + ct(5, "They") - 0.05
for i in range(10): add(hat(), tz + i * 0.04, 1.3)
add(boom(), tz, 0.3)
for i in range(6): add(pluck(880, 0.06), tz + 0.9 + i * 0.17, 0.2)
# 6: playpen slams down
tm = S(6) + ct(6, "f***ing") + 0.05
add(whoosh(0.3), tm, 0.5); add(thud(0.35), tm + 0.28, 1.0); add(crash(), tm + 0.28, 0.35)
# 7: jump into the box
tj = S(7) + ct(7, "hide") - 0.1
add(whoosh(0.35), tj, 0.5); add(thud(0.2), tj + 0.45, 0.7)
# 8: lid drops, bow pops
tm = S(8) + ct(8, "f***ing") + 0.05
add(thud(0.3), tm + 0.25, 0.9); add(pop(), tm + 0.35, 0.8); add(squeak(), tm + 0.45, 0.3)
# 9: lid creaks up
add(squeak(), S(9) + 0.3, 0.25)
for i in range(4): add(pluck([523, 659, 784, 1046][i], 0.3), S(9) + ct(9, "In") + i * 0.15, 0.16)
# 10: low grumble boom
add(boom(), S(10) + 0.2, 0.25)

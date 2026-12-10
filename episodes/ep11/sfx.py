# 0: footsteps in, sniff sniff, disgusted drop
for i in range(3): add(thud(0.08), S(0) + 0.1 + i * 0.22, 0.25)
for i in range(4): add(whoosh(0.08), S(0) + 1.05 + i * 0.25, 0.25)
for i, f in enumerate([392, 330]): add(pluck(f, 0.25), S(0) + ct(0, "hours") + 0.3 + i * 0.15, 0.2)
# 1: paw swipe, bowl clatters over, splash
tk = S(1) + ct(1, "knock") + 0.05
add(whoosh(0.3), tk - 0.15, 0.5); add(thud(0.15), tk + 0.15, 0.5); add(pop(), tk + 0.3, 0.3)
add(trickle(0.7), tk + 0.15, 0.5)
# 2: bowl set down, water pouring, shock boom
tm = S(2) + ct(2, "f***ing") + 0.05
add(thud(0.12), tm - 0.25, 0.4); add(trickle(0.9), tm, 0.55); add(boom(), tm + 0.3, 0.25)
# 3: jump onto the table, lapping
tj = S(3) + 0.05
add(whoosh(0.35), tj, 0.4); add(thud(0.15), tj + 0.4, 0.5)
for i in range(6): add(pluck(1500 + (i % 2) * 200, 0.05), S(3) + ct(3, "drink") + 0.2 + i * 0.2, 0.12)
# 4: coaster tink on the glass
tm = S(4) + ct(4, "f***ing") + 0.05
add(pluck(2637, 0.35), tm, 0.35); add(pluck(3136, 0.3), tm + 0.03, 0.2); add(boom(), tm + 0.05, 0.25)
# 5: pitter-patter, hop onto the rim, lapping toilet water
tg = S(5) + ct(5, "go") - 0.1
for i in range(3): add(thud(0.08), S(5) + 0.05 + i * 0.12, 0.2)
add(whoosh(0.35), tg, 0.4); add(thud(0.12), tg + 0.45, 0.4)
for i in range(4): add(pluck(1400 + (i % 2) * 250, 0.05), tg + 0.6 + i * 0.2, 0.12)
# 6: lid SLAM
tm = S(6) + ct(6, "f***ing") + 0.05
add(whoosh(0.25), tm - 0.15, 0.4); add(thud(0.4), tm + 0.12, 1.0); add(crash(), tm + 0.12, 0.25); add(boom(), tm + 0.15, 0.3)
# 7: fountain set down + running water + cash register ding
add(thud(0.15), S(7) + 0.5, 0.4); add(trickle(2.2), S(7) + 0.5, 0.3)
tp = S(7) + ct(7, "60")
for i, f in enumerate([1568, 2093]): add(pluck(f, 0.3), tp + i * 0.1, 0.25)
# 8: sniffs, then a flat 'nope'
add(trickle(1.6), S(8), 0.2)
for i in range(4): add(whoosh(0.08), S(8) + 0.1 + i * 0.25, 0.25)
for i, f in enumerate([330, 262]): add(pluck(f, 0.3), S(8) + 1.1 + i * 0.18, 0.2)
# 9: jump into the sink, facepalm slap
add(whoosh(0.4), S(9) + 0.05, 0.45); add(thud(0.18), S(9) + 0.45, 0.5)
tm = S(9) + ct(9, "f***ing")
add(thud(0.1), tm + 0.2, 0.5); add(hat(), tm + 0.2, 0.6); add(boom(), tm + 0.1, 0.25)
# 10: tap drips + soft purr
for i in range(3): add(pluck(1760 - i * 60, 0.12), S(10) + 1.05 + i * 1.1, 0.2)
add(purr(2.4), S(10) + 0.2, 0.1)

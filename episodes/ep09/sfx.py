# 0: fork clinks on the plate while he eats
for i in range(5): add(pluck(1760, 0.06), S(0) + 0.3 + i * 0.52, 0.12)
# 1: jump onto the table
tj = S(1) + ct(1, "jump") - 0.05
add(whoosh(0.4), tj, 0.5); add(thud(0.2), tj + 0.45, 0.6)
# 2: plate whooshes up over his head
tm = S(2) + ct(2, "f***ing") + 0.05
add(whoosh(0.45), tm - 0.1, 0.6); add(pluck(1320, 0.1), tm + 0.35, 0.2)
# 3: claws scratching up his back
for i in range(14): add(hat(), S(3) + ct(3, "climb") + i * 0.09, 1.0)
add(squeak(), S(3) + ct(3, "climb") + 0.6, 0.2)
# 4: chair scrapes back, he stands, chewing
tm = S(4) + ct(4, "f***ing") + 0.05
add(whoosh(0.5), tm, 0.4); add(thud(0.3), tm + 0.45, 0.6)
for i in range(3): add(pop(), tm + 0.65 + i * 0.9, 0.35)
# 5: swat, fork flies and clatters on the floor
tb = S(5) + ct(5, "fork") + 0.05
add(whoosh(0.15), tb - 0.1, 0.5); add(pop(), tb, 0.7)
for i, g in enumerate([0.6, 0.35, 0.2]): add(pluck(2200 - i * 200, 0.08), tb + 0.55 + i * 0.12, g)
# 6: grabs the steak, loud chewing
tm = S(6) + ct(6, "f***ing") + 0.05
for i in range(5): add(pop(), tm + 0.6 + i * 0.36, 0.45)
# 7: clock ticking during the stare
for i in range(8): add(pluck(2400, 0.03), S(7) + 0.3 + i * 0.32, 0.18)
# 8: soft happy plucks, piece drops
for i in range(4): add(pluck([523, 659, 784, 1046][i], 0.25), S(8) + ct(8, "gives") + i * 0.15, 0.16)
add(thud(0.12), S(8) + ct(8, "gives") + 0.8, 0.4)
# 9: sad trombone-ish drop + boom
tm = S(9) + ct(9, "f***ing")
for i, f in enumerate([392, 370, 349, 311]): add(pluck(f, 0.3), tm + 0.1 + i * 0.22, 0.2)
add(boom(), tm, 0.3)
# 10: low grumble
add(boom(), S(10) + 0.2, 0.25)

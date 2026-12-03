meow = sf.read(BUILD + "/vo/meow.wav")[0]
ty = ct(0, "yours") - 0.45
add(whoosh(0.5), S(0) + ty, 0.5); add(thud(0.2), S(0) + ty + 0.55, 0.6); add(pop(), S(0) + ty + 0.6, 0.5)
for i in range(3): add(thud(0.12), S(1) + 0.05 + i * 0.22, 0.35)
add(purr(1.6), S(2) + 0.2, 0.5)
tt = ct(3, "tips") - 0.05; tf = ct(3, "folds") - 0.1
add(whoosh(0.4), S(3) + tt, 0.5); add(thud(0.25), S(3) + tt + 0.45, 0.6); add(squeak(), S(3) + tt + 0.3, 0.4)
add(thud(0.3), S(3) + tf + 0.15, 0.7); add(thud(0.2), S(3) + tf + 0.4, 0.6)
add(pop(), S(4) + 0.8, 0.4)
add(whoosh(0.35), S(5) + ct(5, "pulls") + 0.05, 0.7); add(meow, S(5) + ct(5, "pulls") + 0.3, 0.8)
add(whoosh(0.7), S(6) + 0.35, 0.5); add(crash(), S(6) + 1.1, 0.35); add(thud(0.2), S(6) + 1.1, 0.6)
tp = ct(7, "pours") - 0.1
add(whoosh(0.6), S(7) + tp, 0.5); add(thud(0.3), S(7) + tp + 0.8, 0.7); add(squeak(), S(7) + tp + 0.85, 0.4)
add(pop(), S(8) + 0.3, 0.6); add(pop(), S(8) + ct(8, "200") - 0.05, 0.6)
add(pop(), S(9) + ct(9, "box?") - 0.15, 0.6); add(purr(1.0), S(9) + ct(9, "box?"), 0.5)
tf = ct(10, "folds") - 0.05
add(thud(0.35), S(10) + tf + 0.3, 0.8); add(boom(), S(10) + tf + 0.9, 0.7)

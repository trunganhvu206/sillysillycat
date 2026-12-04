meow = sf.read(BUILD + "/vo/meow.wav")[0]
# 0: cat paws at him
for i in range(3): add(pop(), S(0) + ct(0, "want") - 0.1 + i * 0.25, 0.3)
# 1/2: keyboard spam
for i in range(10): add(hat(), S(2) + 0.2 + i * 0.12, 1.2)
add(squeak(), S(2) + 1.2, 0.3)
# 3: laptop slides away
add(whoosh(0.35), S(3) + ct(3, "f***ing") + 0.15, 0.6); add(pop(), S(3) + ct(3, "f***ing") + 0.35, 0.5)
# 4: cat lands on the laptop
add(whoosh(0.4), S(4) + 0.1, 0.4); add(thud(0.2), S(4) + 0.6, 0.6); add(purr(1.2), S(4) + 0.7, 0.4)
# 5: lifted off camera
add(whoosh(0.4), S(5) + ct(5, "f***ing") + 0.1, 0.5); add(meow, S(5) + ct(5, "f***ing") + 0.5, 0.7)
# 6: cup knocked into his lap
tk = ct(6, "knock") + 0.1
add(pop(), S(6) + tk + 0.1, 0.5); add(whoosh(0.5), S(6) + tk + 0.2, 0.4); add(trickle(0.6), S(6) + tk + 0.95, 0.6); add(thud(0.2), S(6) + tk + 0.95, 0.5)
# 7: he jumps up
add(thud(0.3), S(7) + 0.1, 0.7); add(boom(), S(7) + ct(7, "On") - 0.05, 0.5)
# 8: he looks at you
add(purr(1.6), S(8) + 0.7, 0.5)
# 9: the boss's cat
add(pop(), S(9) + ct(9, "walks") - 0.15, 0.5)
# 10/11: he melts, you fume
add(pop(), S(10) + 0.35, 0.6); add(boom(), S(10) + ct(10, "aww.") + 0.1, 0.6)

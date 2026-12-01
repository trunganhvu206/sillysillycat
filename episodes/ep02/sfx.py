# EP2 sound effects (helpers: add, S, ct, boom, whoosh, thud, crash, pop, squeak, trickle, purr, np)
add(whoosh(0.5), S(1) + ct(1, "vibing.") - 0.4, 0.35)          # cucumber slides in
add(boom(), S(3) + 0.03, 1.0); add(squeak(), S(3) + 0.05, 0.9)   # CUCUMBER.
add(whoosh(0.6), S(4) + 0.25, 0.7); add(thud(0.3), S(4) + 1.9, 0.7)
add(pop(), S(4) + ct(4, "Genius!"), 0.5)
for i in range(4): add(pop(), S(6) + 0.8 + i * 0.6, 0.35)        # comments popping in
add(thud(0.12), S(7) + 0.6, 0.3)                                # phone put down
add(whoosh(0.3), S(9) + 1.9, 0.4); add(thud(0.15), S(9) + 2.2, 0.5); add(trickle(0.8), S(9) + 2.2, 0.6)
add(purr(), S(10) + 0.2, 0.5)

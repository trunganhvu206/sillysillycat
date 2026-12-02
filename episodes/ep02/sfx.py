# EP2 sound effects
meow = sf.read(BUILD + "/vo/meow.wav")[0]; what = sf.read(BUILD + "/vo/what.wav")[0]
add(meow, S(2) + 0.45, 0.8); add(meow, S(2) + 1.25, 0.9)
add(pop(), S(3) + 0.8, 0.6)
add(whoosh(0.9), S(4) + 0.4, 0.25)
add(whoosh(0.4), S(5) + 0.1, 0.5); add(pop(), S(5) + 0.55, 0.6)
add(thud(0.25), S(6) + 0.6, 0.6)
add(whoosh(0.5), S(7) + 0.2, 0.5); add(squeak(), S(7) + 0.85, 0.8)
add(crash(), S(8) + ct(8, "lamp.") + 0.3, 0.6)
add(thud(0.3), S(8) + ct(8, "The") + 0.7, 0.7)
add(boom(), S(8) + ct(8, "entire") + 0.65, 1.0); add(crash(), S(8) + ct(8, "entire") + 0.7, 0.9)
add(what, S(9) + 0.12, 0.9)
tf = [c["t"] for c in TL[9]["chunks"] if c["words"][0]["w"] == "He" and c["t"] > 1][0]
for i in range(10): add(pop(), S(9) + tf + i * 0.08, 0.25)
for x in (0.55, 0.85, 1.15): add(thud(0.08), S(10) + x, 0.5)
add(purr(2.0), S(10) + ct(10, "And") + 0.2, 0.5)

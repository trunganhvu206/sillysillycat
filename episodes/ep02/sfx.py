meow = sf.read(BUILD + "/vo/meow.wav")[0]
def snore(d=1.6):
    n = int(d * SR); t = np.arange(n) / SR
    return np.convolve(rng.standard_normal(n), np.ones(80) / 80, 'same') * 6 * np.clip(np.sin(2 * np.pi * 0.9 * t), 0, 1) ** 2
add(meow, S(2) + 0.25, 0.9); add(meow, S(2) + 1.0, 1.2)
add(whoosh(0.6), S(3) + ct(3, "pulls") - 0.1, 0.5)
add(whoosh(0.9), S(4) + 0.4, 0.25)
add(whoosh(0.4), S(5) + 0.1, 0.5); add(pop(), S(5) + 0.55, 0.6)
add(whoosh(0.5), S(6) + 0.15, 0.4); add(thud(0.25), S(6) + 0.6, 0.6)
add(whoosh(0.5), S(7) + 0.2, 0.5); add(squeak(), S(7) + 0.85, 0.8)
add(crash(), S(8) + ct(8, "lamp") + 0.35, 0.6); add(thud(0.2), S(8) + ct(8, "lamp") + 0.4, 0.5)
add(thud(0.3), S(8) + ct(8, "The") + 0.6, 0.7)
add(whoosh(0.5), S(8) + ct(8, "The"), 0.4); add(boom(), S(8) + ct(8, "entire") + 0.72, 1.0); add(crash(), S(8) + ct(8, "entire") + 0.7, 0.9)
add(snore(), S(9) + 0.2, 0.5); add(snore(), S(10) + 0.3, 0.4)
for i in range(6): add(thud(0.1), S(8) + ct(8, "entire") + 0.75 + i * 0.07, 0.35)
add(snore(1.4), S(8) + ct(8, "And") + 0.1, 0.55); add(pop(), S(8) + ct(8, "And") + 0.3, 0.5)

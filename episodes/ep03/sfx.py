meow = sf.read(BUILD + "/vo/meow.wav")[0]
def rattle(d=1.4, rate=9.5):
    n = int(d * SR); t = np.arange(n) / SR; x = np.diff(rng.standard_normal(n), prepend=0)
    return x * (0.5 + 0.5 * np.sign(np.sin(2 * np.pi * rate * t))) * np.abs(np.sin(2 * np.pi * rate * t)) ** 3 * 0.9
def buzz(d=0.28):
    n = int(d * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 160 * t)) * 0.25 * np.minimum(1, np.minimum(t, d - t) / 0.01)
add(whoosh(0.4), S(0) + ct(0, "Vet") - 0.05, 0.5); add(pop(), S(0) + ct(0, "Vet") + 0.3, 0.6)
for i in range(4): add(thud(0.12), S(1) + 0.05 + i * 0.22, 0.35)
add(whoosh(0.8), S(2) + 0.1, 0.5); add(thud(0.15), S(2) + 1.0, 0.4)
add(rattle(1.5), S(3) + ct(3, "shakes") - 0.1, 0.55); add(pop(), S(3) + ct(3, "treat") + 0.1, 0.5)
add(pop(), S(4) + 0.1, 0.5)
for i in range(6): add(thud(0.08), S(4) + 0.2 + i * 0.25, 0.25)
add(whoosh(0.3), S(5) + 0.2, 0.4); add(thud(0.35), S(5) + 0.45, 0.7); add(squeak(), S(5) + 0.5, 0.3)
add(whoosh(0.5), S(6) + ct(6, "picks") - 0.15, 0.5); add(meow, S(6) + ct(6, "picks") + 0.35, 0.9)
add(thud(0.2), S(7) + 0.55, 0.6); add(squeak(), S(7) + 0.6, 0.6)
add(whoosh(0.7), S(8) + ct(8, "turns") - 0.1, 0.5); add(thud(0.3), S(8) + ct(8, "turns") + 0.6, 0.7)
add(whoosh(0.4), S(8) + ct(8, "drop") - 0.25, 0.5); add(thud(0.3), S(8) + ct(8, "drop") + 0.1, 0.8); add(pop(), S(8) + ct(8, "drop") + 0.15, 0.5)
for i in range(3): add(buzz(), S(9) + 0.35 + i * 0.4, 0.6)
add(pop(), S(10) + 0.1, 0.5); add(boom(), S(10) + ct(10, "is") + 0.55, 0.8)

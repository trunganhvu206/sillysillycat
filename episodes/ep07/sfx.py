# 0: the door slams shut in your face
add(thud(0.35), S(0) + 0.32, 0.9); add(pop(), S(0) + 0.4, 0.3)
# 1: scratching the door
for i in range(14): add(hat(), S(1) + 0.4 + i * 0.12, 1.2)
# 2-5: he turns the music up (bass through the door) until he opens it in 6
m0 = S(2) + ct(2, "f***ing") + 0.1; m1 = S(6) + ct(6, "f***ing") + 0.05
add(boom(), m0, 0.35)
bt = 60 / 140; t = m0; k = 0; mel = [196, 196, 233, 262, 196, 175, 196, 233]
while t < m1:
    add(kick(), t, 0.75); add(pluck(mel[k % 8] / 2, 0.3), t, 0.22)
    if k % 2: add(hat(), t + bt / 2, 0.4)
    t += bt; k += 1
# 3: paw slides under the door
add(whoosh(0.5), S(3) + 0.35, 0.35)
# 4: towel shoved into the gap, paw pushed out
add(whoosh(0.3), S(4) + ct(4, "f***ing") + 0.05, 0.6); add(thud(0.2), S(4) + ct(4, "f***ing") + 0.35, 0.6); add(squeak(), S(4) + ct(4, "f***ing") + 0.4, 0.35)
# 6: door swings open
add(squeak(), S(6) + ct(6, "f***ing"), 0.3); add(whoosh(0.4), S(6) + ct(6, "f***ing") + 0.05, 0.5); add(pop(), S(6) + ct(6, "f***ing") + 0.4, 0.4)
# 7: little steps in, sniffing, steps out
for i in range(4): add(hat(), S(7) + 0.15 + i * 0.25, 0.7)
for i in range(4): add(whoosh(0.08), S(7) + ct(7, "sniff.") + i * 0.13, 0.5)
for i in range(5): add(hat(), S(7) + ct(7, "straight") - 0.3 + i * 0.22, 0.7)
# 8: door closes
add(thud(0.35), S(8) + ct(8, "closes.") + 0.05, 0.9); add(pop(), S(8) + ct(8, "closes.") + 0.3, 0.5)
# 9: frantic scratching again
for i in range(14): add(hat(), S(9) + 0.1 + i * 0.11, 1.3)

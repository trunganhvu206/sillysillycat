# 0: clock blips, warm sparkle, hunting wiggle on "want"
for i in range(2): add(pluck(1568, 0.12), S(0) + 0.1 + i * 0.5, 0.15)
tw = S(0) + ct(0, "want")
for i in range(5): add(hat(), tw + 0.1 + i * 0.09, 0.3)
# 1: footsteps (him leaving), hop into the spot, happy notes
for i in range(4): add(thud(0.06), S(1) + 0.1 + i * 0.3, 0.2)
ts = S(1) + ct(1, "steal") - 0.05
add(whoosh(0.35), ts, 0.4); add(thud(0.12), ts + 0.45, 0.35)
for i, f in enumerate([523, 659, 784]): add(pluck(f, 0.3), ts + 0.6 + i * 0.12, 0.22)
# 2: slide across the sheet, shock, FLOP into bed
tm = S(2) + ct(2, "f***ing") + 0.05
add(whoosh(0.4), tm, 0.45); add(boom(), tm + 0.05, 0.2)
tp = S(2) + ct(2, "pillow!") - 0.1
add(thud(0.3), tp, 0.7); add(pop(), tp + 0.02, 0.3)
# 3: hop onto the pillow, smug notes
tl = S(3) + ct(3, "lie") - 0.1
add(whoosh(0.25), tl, 0.35); add(thud(0.1), tl + 0.35, 0.35)
for i, f in enumerate([784, 659]): add(pluck(f, 0.3), tl + 0.55 + i * 0.15, 0.2)
# 4: pillow flips (whoosh), lands on the cat (thud), muffled mmph squeaks
tm = S(4) + ct(4, "f***ing") + 0.05
add(whoosh(0.5), tm - 0.05, 0.5); add(thud(0.25), tm + 0.45, 0.6); add(boom(), tm + 0.45, 0.2)
for i in range(3): add(squeak(), tm + 0.75 + i * 0.35, 0.18)
# 5: hop onto chest, kneading taps, OW on "With"
add(whoosh(0.3), S(5) + 0.05, 0.35); add(thud(0.1), S(5) + 0.4, 0.3)
tk = S(5) + ct(5, "knead") - 0.15
for i in range(7): add(hat(), tk + i * 0.14, 0.4)
tc = S(5) + ct(5, "With")
add(pop(), tc, 0.5); add(boom(), tc, 0.2)
# 6: he sits up (whoosh), cat slides off, big sigh-thud; FLOP on the floor
tm = S(6) + ct(6, "f***ing") + 0.05
add(whoosh(0.45), tm - 0.1, 0.4); add(thud(0.12), tm + 0.3, 0.3)
tH = S(6) + ct(6, "He") - 0.1
add(thud(0.35), tH, 0.8); add(pop(), tH, 0.25)
# 7: hop into the spot, happy notes, then cold: shivery high trickle + sad notes
add(whoosh(0.3), S(7) + 0.05, 0.35); add(thud(0.1), S(7) + 0.45, 0.3)
for i, f in enumerate([523, 659, 784]): add(pluck(f, 0.3), S(7) + 0.6 + i * 0.12, 0.2)
tc = S(7) + ct(7, "It's") - 0.05
add(trickle(1.2), tc, 0.25)
for i, f in enumerate([392, 311]): add(pluck(f, 0.35), tc + 0.3 + i * 0.25, 0.22)
# 8: paw steps, hop onto him, oof thud, purr starts
for i in range(3): add(thud(0.05), S(8) + 0.05 + i * 0.13, 0.2)
ts = S(8) + ct(8, "sleep") - 0.1
add(whoosh(0.3), ts, 0.35); add(thud(0.2), ts + 0.4, 0.5)
add(purr(2.4), ts + 0.6, 0.25)
# 9: purring through the end
add(purr(2.9), S(9), 0.3)

# The "So You're a Cat" viral formula

Built from (a) 7 reference videos Tranh sent (Dale ×2, Little Timmy, shower war, cat "ugly & dumb", morrow.studio3d voxel, fart cat) measured with speech-to-text + pause analysis, and (b) 2026 platform research (YouTube Shorts + Instagram Reels ranking).

## What the platforms reward
- **First 2–3 seconds decide everything.** Retention at 3 s tracks overall performance; aim for ≥70% "viewed vs swiped".
- **Watch time / completion first, then shares.** On Reels the order is watch time → sends (DM shares) per reach → likes per reach; sends matter most for reaching non‑followers.
- **Loops & replays** count as extra watch time. A video whose last beat flows back into the first gets replayed.
- **Length:** 25–40 s is the sweet spot for this format.
- **Consistency:** one episode every day, same slots (IG 08:00, YT 09:00 Melbourne via the Buffer queue).
- **Originality:** recurring original characters and lore beat reposted or templated content. Never reuse a script.

## The episode recipe
1. **Hook (0–2 s):** "So you're a cat." with the cat already on screen + the situation in the next line ("It's 3 a.m.…"). No intro, no logo.
2. **Escalation chain (Dale structure):** the cat does a thing → consequence → the cat escalates → bigger consequence. Use the fixed beats: *So you…*, *Genius!*, *Except…*, *But…*, *Then…*.
3. **One new visual event every ≤3 s:** entrance → fast decisive action → short readable hold → hand-off. Never an unchanged shot longer than ~3 s.
4. **Payoff (last 3 s):** "Much better." with the cat smug or content. Where possible the ending visually resets to the opening (loop).
5. **Relatable truth:** every episode is built on something real cat owners recognise (3 a.m. chaos, cucumbers, vet day, boxes, keyboard walking). That's what makes people **send it to a friend**.

## Script structure — learned from the full transcripts (READ BEFORE WRITING ANY SCRIPT)
The Dale videos (both) and the "shower war" video are not "a sequence of events". They are an **arms race**:

1. **Line 1 = one simple, relatable want** (≤6 words): "You just wanna sleep." / "You just want breakfast."
2. **Line 2 = the obstacle / antagonist**, ideally a recurring named character (like Dale): "But Dale keeps sneaking into your house to sleep with you."
3. **Escalation loop, 4–6 rounds.** Every round has exactly three beats:
   - **So you <solution>.** Each solution is bigger and more absurd than the last (fence → barbed wire → brick wall → stone walls → towers with guards).
   - **Sarcastic reaction**, said right after the solution and *before* it fails: "Genius!" / "Clever." / "Perfect!" / "Much better."
   - **But / Except <antagonist beats it> in one concrete, visual, surprising way** ("throws a blanket over the spikes", "brings a ladder", "doesn't skip leg day").
4. **Resolution:** the most extreme solution finally works ("Now you finally sleep in peace."), or an ironic twist where the antagonist didn't even notice ("That was so romantic. Let's do it every day.").
5. **Loop:** the last line repeats the first line so the video flows straight back into itself.

**Tranh's version of the loop (from EP2 on):** no sarcastic "Genius! / Clever. / Perfect!" and no growl after every round. The **narrator freaks out out loud** every time the human counters, like the Dale narrator: "And he f***ing pulls the blanket over his head!", "And he f***ing catches it! With his eyes closed!" Mark those lines `emph: 2` in script.json (spoken a bit faster and louder) and put the swear as a `{"clip": "bleep"}` (1 kHz beep, caption "f***ing"). The cat's frustration shows on screen (wide eyes, small red anger mark), not in growls. The cat never gets what it wants.

Rules: short sentences (4–10 words); every "So you…" must be a reaction to the previous "But…"; never "then this happened, then that happened"; counters must be things we can *show*. Little Timmy variant: third-person horror setup, escalating creepiness, twist that flips who is scary, last line = first line.

EP1 roughly followed this. The first EP2 (cucumber, linear chain of events) did not, and Tranh rejected it.

## Delivery rules (from Tranh's feedback, don't break these)
- Voice: Kokoro **am_adam** (Tranh's pick on 2026-12-02, replaced am_liam), speed ~1.12. No pitch shifting or voice blending (sounded robotic and "creepy").
- Each sentence spoken in one breath. Pause ~0.5–0.8 s between phrases (Tranh's own reading), ~0.4 s after punch lines. Don't add extra pauses before "Genius!".
- Keep word endings, but don't over‑pronounce final b/d. Use the engine's clean() trim, not a hard trim.
- Write numbers + a.m. so they are read correctly ("3 a.m.", not "3 AM" → "am").
- A human reaction sound (scream) goes **before** "Genius!".
- Captions: Poppins Bold, white, 1–2 words, centred at x=425 (keep the right 230 px clear for the like/comment rail) and 66% height, key words yellow. Reaction lines ("Genius!", "Much better.") fully yellow. No multicolour, no white flash, no all caps.
- Story must be believable for the human (Tranh rejected "human buys security cameras + hires guards").

## Packaging
- Title: `So You're a Cat… <situation> 😼 #shorts` (under 60 chars).
- Caption: one relatable line + "New episode every day." + an invitation to send it ("Send this to someone whose cat does this 👇").
- Hashtags: YouTube 3–5 (#cat #funnycats #brainrot #3danimation #shorts); Instagram 5–6 (+ #catsofinstagram #catreels).
- Pinned comment idea (Tranh posts manually; first comment needs a paid Buffer plan).

## Improve with data
Every Sunday, check Buffer post metrics (views, watch time, shares) for the week. Write the winners/losers into SERIES.md under "Learnings", and bias the next scripts toward what kept people watching.

## Hook + timing check (ig-reel / ig-human tools, used from EP2 on)
Tools: `git clone https://github.com/Jakeschincariol/instagram-agent-skill ~/ig-tools && git -C ~/ig-tools checkout d03c56bb598be770c60b201f94237e5d1a4268a6`, run with `python3 -I` from outside that folder.
1. Write 3+ hook lines (spoken), score them: `python3 -I ~/ig-tools/skills/ig-reel/hookscore.py hooks.txt`. Use one that scores STRONG (70+). Hooks with a time/number, a stake ("won't", "starving") and "you" score best, e.g. EP2 "5 a.m. You're starving. He won't wake up." = 84.4.
2. Put the hook on screen from frame 1 as a yellow card, ≤6 words, inside the safe zone (y 230–1440, right 230 px clear), e.g. "5 A.M. VS EMPTY BOWL".
3. Time the script: `python3 -I ~/ig-tools/skills/ig-reel/beats.py script.txt --target 35`. Fix: hook ≤ ~3 s, no beat over 4 s, last line echoes a word from the hook (loop).
4. Caption: `python3 -I ~/ig-tools/skills/ig-human/detect.py caption.txt`; aim for 65+ (contractions, one number, varied sentence length). The narration itself is meant to be short punchy lines, so its burstiness score stays low on purpose.

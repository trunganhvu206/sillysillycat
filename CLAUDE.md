# So You're a Cat — how to make and post an episode

Owner: Tranh (Trung Anh Vu). Talk to Tranh in Vietnamese. Channels: YouTube **sillysillycat**, Instagram **silly.sillycat**.
Read `VIRAL_FORMULA.md` (rules + Tranh's feedback) and `SERIES.md` (queue + log) before writing anything.

## Repo layout
- `engine/index.html` — three.js 3D engine: night bedroom, orange tabby `cat`, grey `big` cat, `human`, `cup`, `puddle`, `pee`, `lamp`, clock, captions, overlays. It evals `episodes/<ep>/scenes.js`.
- `engine/make.py` — pipeline: `setup`, `voice`, `stills`, `render`, `mix`, `all` (see its docstring).
- `episodes/<ep>/script.json` — narration segments per scene `[text, emph(0/1), gap_seconds]`, clips (e.g. scream), highlight words, beat mutes, caption + hashtags.
- `episodes/<ep>/scenes.js` — one `S.push((t, D, sc) => {...})` per scene: pose characters, move camera with `setCam(pos, lookAt, fov)`. Copy patterns from `episodes/ep01/scenes.js`. New props: create them with THREE in scenes.js and hide/reset them in `globalThis.epReset = (T) => {...}` (called every frame before the scene).
- `episodes/<ep>/sfx.py` — sound effects timed with `S(i)` and `ct(i, word)`.
- `episodes/<ep>/<ep>.mp4` — the final file that gets posted (committed). `build/` is ignored.

## Daily run (scheduled)
1. `python3 engine/make.py setup`.
2. Take the first `todo` row in SERIES.md (or write new episodes if fewer than 3 `todo` remain).
3. Write `script.json`, `scenes.js`, `sfx.py` following VIRAL_FORMULA.md (script structure + "Hook + timing check" with the ig-reel tools). 9–12 scenes, 25–40 s. Voice: am_adam. Copy the hook-card overlay from episodes/ep02/scenes.js.
4. `python3 engine/make.py voice <ep>` then `stills <ep> <times…>` at the busiest moments of every scene. **Look at the sheet** (Read the jpg): characters in frame, captions readable, no clipping through walls/bed. Fix and repeat.
5. `python3 engine/make.py render <ep>` (≈6–8 min, run in background and poll) then `mix <ep>`. Read `build/contact.jpg` to check the whole film.
6. **Stats:** follow `.claude/skills/sillycat-stats/SKILL.md` "Log" to append day-1/3/7 snapshots of posted episodes to `stats/stats.csv`. Empty Metricool data for posts under 48 h is normal; never block the episode on stats.
7. Commit only `episodes/<ep>/` (script, scenes, sfx, mp4), `stats/` + SERIES.md; push to `main`.
8. Video URL: `https://raw.githubusercontent.com/trunganhvu206/sillysillycat/main/episodes/<ep>/<ep>.mp4` (check it returns 200).
9. Buffer (org "My organization" 6b0ee67367a5ff5431c6b5d9), `mode: addToQueue`, `schedulingType: automatic`:
   - YouTube 6b0eed4d8541f09ecb0ad968: `metadata.youtube = {type: "short", title, categoryId: "23", privacy: "public", madeForKids: false}`, text = caption + YouTube hashtags.
   - Instagram 6b0eefcd8541f09ecb0b1620: `metadata.instagram = {type: "reel", shouldShareToFeed: true}`, text = caption + Instagram hashtags. No firstComment (paid feature).
   - Queue slots: IG 08:00, YT 09:00 Australia/Melbourne → the episode goes out the next morning.
10. Mark the episode `queued <date>` in SERIES.md, push, and tell Tranh (in Vietnamese) what was queued, with the video so Tranh can veto it in Buffer before it posts.
11. If any check fails (render error, bad frames you can't fix, upload URL not 200), do NOT queue a broken video: save Buffer drafts or skip, and report what went wrong.

## Weekly review
Once a week (scheduled) follow "Review" in `.claude/skills/sillycat-stats/SKILL.md`: compare episodes on real numbers, write `stats/review-<date>.md`, propose at most 3 edits to VIRAL_FORMULA.md and ask Tranh (in Vietnamese) which to apply. Never edit VIRAL_FORMULA.md without Tranh's yes.

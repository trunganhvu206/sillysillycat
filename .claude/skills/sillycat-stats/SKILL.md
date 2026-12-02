---
name: sillycat-stats
description: >-
  Feedback loop for "So You're a Cat": pull each episode's real numbers from
  Metricool (and Buffer as backup) into stats/stats.csv, and on review days
  compare episodes, say what wins and why, and propose changes to
  VIRAL_FORMULA.md for Tranh to approve. Use in the daily run (step "Stats"),
  for the weekly review, or when Tranh asks "tập nào đang ăn", "số liệu thế
  nào", "why did this flop", "review the week".
---

# sillycat-stats

Two jobs. **Log** runs every day and is quick. **Review** runs once a week (or when Tranh asks).
Numbers come from tools, never from memory or guesses. If a tool returns nothing, write nothing
for that cell and say so.

## Where the numbers come from

Metricool brand id **8490509** (Instagram silly.sillycat + YouTube sillysillycat), via
`getAnalyticsDataByMetrics` with `from`/`to` covering the publish dates (ISO, +11:00).

- **Instagram reels:** `IGRE02` date+time, `IGRE03` caption, `IGRE06` url, `IGRE23` views,
  `IGRE11` reach, `IGRE10` likes, `IGRE07` comments, `IGRE21` shares, `IGRE12` saves,
  `IGRE24` avg watch time (s), `IGRE27` retention (% of video watched),
  `IGRE28` view rate (>3 s), `IGRE30` skip rate (swiped in first 3 s).
- **YouTube (videos published in range):** `YTVP02` date+time, `YTVP17` title, `YTVP05` url,
  `YTVP06` views, `YTVP08` avg view duration (s), `YTVP09` likes, `YTVP11` comments,
  `YTVP12` shares. Do not use the `YTVI*` fields, they are deprecated.
- **Backup:** Buffer `list_posts` (org 6b0ee67367a5ff5431c6b5d9, status sent,
  includeMetrics true) gives views, likes, comments, engagement rate when Metricool is empty.
  Mark those rows `source=buffer`.

Metricool can lag a day behind. An empty result for a post younger than 48 h is normal.

## Match a post to an episode

YouTube: the title contains `EP<n>`. Instagram: the caption starts with the episode's
`caption` from `episodes/<ep>/script.json`. If a post matches nothing, log it with `ep=?`
and mention it.

## Log (daily)

`stats/stats.csv`, one row per episode × platform × snapshot. Header:

```
ep,platform,posted_at,snapshot_at,age_days,views,reach,likes,comments,shares,saves,avg_watch_s,retention_pct,view_rate_pct,skip_rate_pct,length_s,source,url
```

1. Pull the last 10 days of posts from both platforms.
2. For each post, take a snapshot when its age is about **1, 3 and 7 days** (the first run
   on or after that age). Skip the snapshot if that age is already in the file.
3. `length_s` is the mp4 duration (`ffprobe`). Append rows; never edit old rows.
4. Commit `stats/` with the episode commit.

## Review (weekly)

Needs at least 3 episodes with a day-3 snapshot. Fewer than that: say "chưa đủ dữ liệu" and
stop. Never draw a rule from one episode.

1. Load `stats/stats.csv`. Use the **day-3** row per episode and platform, so young and old
   episodes compare fairly.
2. For each episode, read `episodes/<ep>/script.json` and SERIES.md for what it was: premise,
   the counter-move ("So you…"), ending, scream yes/no, voice, length, number of scenes.
3. Rank by **retention / avg watch time first**, then skip rate, then shares+saves, then
   views. Views follow retention on Shorts and Reels; likes matter least.
4. Find what the top third share that the bottom third does not. Run the arithmetic in code,
   not in your head. Name the pattern only if it holds on both platforms or on 3+ episodes.
5. Check the first 3 seconds: a high skip rate means the opening frame or first line lost them.
   Look at the opening still of the worst episode against the best.
6. Write `stats/review-YYYY-MM-DD.md`: the table, the 2–3 findings with the numbers behind
   them, and at most **3 proposed edits** to VIRAL_FORMULA.md, each quoted as the exact
   line to add or change.
7. **Do not edit VIRAL_FORMULA.md yourself.** Tranh approves each change. Their past feedback
   in that file outranks any number. If a finding contradicts it, report the finding and
   leave the rule.
8. Tell Tranh in Vietnamese: the best and worst episode, the findings in plain words, the
   proposed edits, and ask which to apply.

## Honest limits

A small channel's numbers swing on luck: one share can double a day's views. Say how many
episodes a finding rests on. Early on, report trends, not rules.

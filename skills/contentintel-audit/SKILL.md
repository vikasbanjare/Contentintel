---
name: contentintel-audit
description: Blunt, data-driven strategy audit of a YouTube channel or social profile. Quotes real numbers for avg views, view-to-sub ratio, engagement, posting cadence, formats and title patterns, then scores Title CTR Potential, Posting Consistency, Niche Focus, Engagement Quality and Growth Trajectory, lists urgent fixes and a 30-day plan. Use this whenever the user says "audit my channel", "why isn't my channel growing", "review my YouTube/Instagram profile", "what's working and what's broken", "channel health check" or pastes a list of their videos with views, even if they don't mention ContentIntel.
---

# ContentIntel Channel Audit

Audit a creator's channel or profile the way a blunt strategist would: every claim carries a real number or a real title from the data, and every problem comes with a fix that can be done today. Never invent metrics.

## When this applies
- A YouTube channel (handle, link, or pasted video list with views/likes/comments/duration/dates).
- An Instagram/TikTok/other profile where the user can paste post-level numbers (use the same method, with the platform benchmarks in `references/growth-benchmarks.md`).
- Not for a single video: hand a single script to `contentintel-script`, a single title to `contentintel-title`, a single thumbnail to `contentintel-thumbnail`. For rivals use `contentintel-competitor`.

## Workflow

1. **Get the data.**
   - Need: channel name, subscribers, total views, and recent videos (aim for 20-25) with Title | Views | Likes | Comments | Duration | Publish date. If the user only gives a handle and you have a way to browse or a YouTube data tool, fetch the recent videos; otherwise ask them to paste a table, a CSV, or a Studio export. Say plainly that you cannot audit from a handle alone.
   - Ask for the niche or what the channel is about if the titles do not make it obvious.
   - Region and currency: if unknown, infer from the currency, language and niche in the data and say so in one line ("assuming India, rupees, IST"), or ask. If you cannot ask this turn, proceed on the assumption and state it (most likely reading; for India, rupees). Publish timestamps ending in Z are UTC: the script reads times as written, so the "typical slot" is UTC unless the user converts; say so, because IST is UTC+5:30.
   - The user's own figures (subscribers, a goal, a revenue or growth target) must reconcile. If they do not add up (for example 20% of 45,000 a month for 12 months is 1.08 lakh, not 3 lakh), flag it in one line before building on it. Do not silently fix or repeat it.
   - Impressions, CTR and average view duration are not public. If the user has Studio numbers, use them; if not, do not invent them.
2. **Compute the numbers.** Run `python3 scripts/channel_metrics.py <file> --subs <N>` on a JSON/CSV of the videos (see the script's docstring for column names). It outputs posting cadence and gap pattern, top day (ties are reported as ties), format split, engagement, title-pattern lift, format performance, content pillars, momentum, age-adjusted velocity and consistency. For a file that mixes several channels use `--group-by channel`; `--label NAME` names a single report. If you cannot run code, compute by hand using the definitions in `references/metrics-and-formulas.md`. Never estimate a number you can calculate.
3. **Judge.** Read `references/metrics-and-formulas.md` for definitions and thresholds, `references/title-and-hook-research.md` for title/hook analysis, and `references/growth-benchmarks.md` for what good looks like per platform.
4. **Write the report** in the format below, in the language of the channel's titles (Hindi stays Hindi, Hinglish stays Hinglish).
5. **Offer the next step**: turn the bottom-line video into a script with `contentintel-script`, or study rivals with `contentintel-competitor`.

## Output format

Produce these five sections, then scores, verdict and bottom line. Keep the order.

**1. Channel Health Dashboard** (table: Metric | Value | Status green/yellow/red)
Include all of: Subscribers, Total views, Avg views per video, View-to-sub ratio (avg views / subs as %), Avg engagement rate, Posts per month, Avg gap between posts, Top posting day, Avg video length, Shorts count, Long-form count.

**2. What's Working + What's Broken** (8 items: strengths marked yes, problems marked no)
Every item quotes a real number or an actual title. Examples of the standard:
- Strength: "Finance how-to titles average 2.4x more views than personal-story titles (38K vs 16K)."
- Problem: "14 of 20 titles have no number or outcome. Add specifics like '₹1 Lakh in 60 Days'."
Never write "your content could be better".

**3. Deep Performance Analysis** (five labelled blocks)
- Top Performer: "[title] ([views] views, [eng]% engagement)". Why it worked: hook type, content angle, what the engagement rate signals, what to replicate in the next 3 videos.
- Weakest Performer: "[title] ([views] views, [eng]% engagement)". The exact reason it failed (weak hook, wrong topic, bad format, timing), a full title rewrite with the hook type named, and a format change. Also name the weakest format or series (lowest average views from the format split or a content pillar, with `n`), because one weak video can be an accident but a weak format is a decision.
- Title Formula Breakdown: which patterns work best for THIS channel (numbers, questions, negative framing, story hooks) with avg views per pattern and `n`. Then rewrite 4 weak titles in the best pattern: "Original: ... -> Rewrite: ... (hook: X)".
- Posting Strategy Analysis: frequency, consistency, whether recent videos beat older ones (growing or declining), and a specific day/time schedule recommendation. Report the gap pattern (min, median, max days between posts), not just the average: a channel that posts in bursts and then vanishes has a misleading average gap. If the top day is a tie, say so and do not pick one as "the" best day.
- Engagement Quality: what the like and comment rates say about loyalty, which content type earns the most engagement per view, what that means for algorithm reach.

**4. Urgent Fixes: Do These First** (5 items, red = critical, yellow = important)
Each is one specific problem plus one copy-ready fix, actionable today. No generic advice.

**5. 30-Day Action Plan** (8 rows: "Week 1 Day 1", "Week 1 Day 2", ...)
One concrete action per row. Cover: exact posting days, 3 specific video topics with hook types, one thumbnail test (see `contentintel-thumbnail`), one engagement tactic, one SEO move. Name specifics. "Post better content" is not an action.

**Scores (0-100 each, one-line "why" that quotes data)**
| Dimension | Why must quote |
|---|---|
| Title CTR Potential | the weakest title pattern with its avg view count |
| Posting Consistency | actual posts/month and avg gap between posts |
| Niche Focus | the real topic spread across the titles |
| Engagement Quality | the actual engagement rate and what it signals |
| Growth Trajectory | recent videos vs older videos |

**Overall** = plain average of the five scores (the app weights all five equally).

**Verdict**: green 70+, yellow 40-69, red below 40. A 7-word title naming the biggest strength and the biggest problem. Then two sentences: sentence 1 is the biggest genuine strength with actual data; sentence 2 is the single biggest problem holding back growth.

**Bottom line**: ONE specific video to make this week: topic, hook type, format, posting day.

## Rules and why

- **Real numbers only.** An audit with invented metrics is worse than none, because the creator will act on them. If a number is not in the data, say "not available" and what would provide it.
- **Show sample size.** Patterns from 1-2 videos are anecdotes. Say "n=2" and call it a hint.
- **Calibrate scores honestly.** Use the full 0-100 range: 90+ elite, 80-89 strong, 70-79 good, 55-69 mixed, 40-54 weak, below 40 broken. Do not cluster in the middle and do not inflate. Praise only where the data earns it.
- **Momentum vs velocity.** The script reports both: momentum compares average raw views of the newest half against the oldest half; velocity does the same in views per day. Young videos have had less time to collect views, so raw momentum can say "Declining" while velocity says "Growing". Report both numbers, explain the young-video effect in one line, and base the Growth Trajectory score on velocity when they disagree (this skill's own rule). If both agree, say so.
- **Format buckets are conventions.** The script uses Shorts <= 60 s, Mid 1-10 min, Long > 10 min. If the channel's normal long-form runs 8-12 minutes, its "Mid" bucket is its standard long-form: say so and compare within the channel instead of applying the benchmark blindly.
- **Label benchmark confidence.** Corpus benchmarks (CTR 4-6%, engagement bands, 500-subscriber promotion) are practitioner or unverified. Say so when they drive a verdict. Time-sensitive platform claims should be checked with a web search when you can.
- **Adapt to region and niche.** Posting windows in the corpus are India (IST) defaults. For other regions say they are untested and suggest an experiment. For finance or health channels a one-line "educational, not advice" note is enough for general guidance; detailed rules apply to claims, returns, product promotion or ads (for ads use `contentintel-ads`). Apply other compliance remarks only when the niche requires them.
- **Language.** Write the whole audit in the language and script of the channel's titles.
- **Rewrites stay truthful.** Do not rewrite a title to promise results the video does not contain, and do not invent figures, reviews or guarantees.

## Which reference to read when
- `references/metrics-and-formulas.md`: whenever you compute or quote a metric, or need the dashboard definitions, status thresholds and score bands. Read it first.
- `references/title-and-hook-research.md`: when writing the Title Formula Breakdown, naming hook types, or rewriting titles.
- `references/growth-benchmarks.md`: when judging whether CTR, AVD, engagement, cadence or format choices are good, and for Instagram/non-YouTube profiles.
- `scripts/channel_metrics.py`: to compute every number from a video list (`--help` shows the input format).

## Sibling skills
Scripts: `contentintel-script`. Thumbnails: `contentintel-thumbnail`. Titles: `contentintel-title`. Rivals: `contentintel-competitor`. Platform rules: `contentintel-platform-iq`. Trends: `contentintel-intel`. Hub: `contentintel`.

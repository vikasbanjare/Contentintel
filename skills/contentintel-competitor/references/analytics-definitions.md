# Metrics, formulas and thresholds (competitor view)

Contents: 1. Inputs · 2. Channel Health Dashboard metrics · 3. Computed analytics (how the numbers are made) · 4. Reading the numbers · 5. Score and verdict thresholds

These are the exact definitions ContentIntel uses. Use them so that every number in an audit can be reproduced. `scripts/channel_metrics.py` computes all of them from a list of videos.

## 1. Inputs the audit works from

Channel name, subscribers, total channel views, and per-video rows: Title | Views | Likes | Comments | Engagement % | Duration | Age. The app fetched the 25 most recent videos. If the user gives fewer than ~10 videos, say the trends are weak signals.

## 2. Per-competitor metrics (one row each; the competitor report adds median views, views-per-day, comment rate, momentum, consistency, best format and top pillar)

| Metric | Definition |
|---|---|
| Subscribers | as given |
| Total views | as given |
| Avg views per video | mean of views across videos that have views > 0 |
| View-to-sub ratio | avg views / subscribers, as a % |
| Avg engagement rate | mean over videos of (likes + comments) / views x 100 |
| Posts per month | videos / span in days x 30 (span = newest date minus oldest date in the sample) |
| Avg gap between posts | span in days / (videos - 1), rounded |
| Top posting day | day of week with the most uploads in the sample |
| Avg video length | mean duration over videos with a duration |
| Shorts count | duration <= 60 s |
| Long-form count | duration > 10 min (600 s). 61 s to 10 min is "mid" |

Row level: green = strong, yellow = average, red = weak. The source gives no numeric cut-offs for these row colours. Judge against the channel's own spread and the benchmarks in `growth-benchmarks.md` (where a benchmark is labelled unverified, say so).

## 3. Computed analytics (client-side in the app)

- **Title patterns**: for each pattern, average views of titles that match it and "lift" = (pattern avg / channel avg - 1) x 100. Needs >= 3 videos with views. Patterns and tests: Numbered list (`N ways|tips|things|reasons|mistakes|steps|secrets|signs|habits|rules`), Has a number, Question (`?`), How/Why/What (title starts with how/why/what/when), Negative framing (mistake, wrong, fail, worst, stop, never, avoid, don't), Power word (secret, never, always, best, worst, truth, only, revealed, shocking, proven, ultimate, free, nobody, everyone), Bracket/qualifier, Year (20xx). A pattern with one matching video is an anecdote, not a pattern: quote `n`.
- **Format performance**: average views by Shorts (<= 60 s) / Mid (61-600 s) / Long-form (> 600 s). The 60 s cut-off is the app's convention. Shorts can now be longer (see `contentintel-platform-iq`: the corpus says the Shorts limit was raised to 3 minutes in 2025), so say when a "mid" video may actually be a Short.
- **Content pillars**: recurring words and word-pairs in titles (stop-words removed, words of 4+ letters), kept when they appear in >= 2 videos; single words already inside a pair are dropped; top 8 by count then avg views; each has avg views, avg engagement and lift vs channel average. Needs >= 4 videos with views. The app only understood Latin-letter titles; the script also handles other scripts.
- **Median views**: the middle value of the sorted views; for an even count, the average of the two middle values (the original app took the upper-middle value, which overstated it; the script now uses the conventional median).
- **Like rate / comment rate**: mean of likes/views and comments/views, as %. Comments are the stronger loyalty signal.
- **Views per day (velocity)**: views / days since publish (minimum 1 day), averaged. A proxy for how fast a video earned its views, so old and new videos can be compared fairly.
- **View consistency**: coefficient of variation (std dev / mean) of views. < 0.6 = Steady, 0.6 to 1.2 = Variable, > 1.2 = Spike-driven (relies on a few hits).
- **Growth momentum**: average views of the newest half of videos vs the oldest half. > +20% = Growing, < -20% = Declining, otherwise Flat. Caveat: newer videos have had less time to accumulate views, so "Declining" on videos under ~2 weeks old may only mean they are young. Use views-per-day to check before calling a decline: the script prints the same newest-half vs oldest-half comparison in views per day ("age-adjusted velocity") and a caution line when the two disagree.
- **Breakout hits**: videos above 2.5x the median views (top 3).

## 4. Reading the numbers

- Compare engagement within the channel and against the same format; Shorts and long-form engage differently.
- Likes+comments over views is a simple engagement rate. It is not a YouTube-reported metric. Never present it as one.
- Impressions, CTR and average view duration are NOT visible from public data. If the user has YouTube Studio numbers, use them (benchmarks in `growth-benchmarks.md`); if not, do not invent them and label title-CTR judgements as inferred from view performance and title pattern.

## 5. Score and verdict thresholds

- Score bands used by the app for every score: 90-100 elite, 80-89 strong, 70-79 good, 55-69 mixed, 40-54 weak, below 40 broken. Use the full range. Do not cluster in the 50s-60s, and do not withhold 80+ from a dimension that is well executed.
- Verdict colour: green 70+, yellow 40-69, red below 40.
- Headline weighting for competitor analysis: the app derives the overall from the dimension scores with a weight table. "Title Hook Strength" has weight 3 (its name contains "hook"); Posting Consistency, Engagement Quality, Content Depth and Overall Threat Level have the default weight 1.5. If you report a single overall, compute it that way and say how.
- Competitor verdict colour is NOT the 70/40 rule above: it is red if the competitor is hard to beat and yellow if beatable.

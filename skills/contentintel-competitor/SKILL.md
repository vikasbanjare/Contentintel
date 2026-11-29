---
name: contentintel-competitor
description: Competitive intelligence on rival YouTube channels or creators. Compares up to 4 competitors on views, engagement, posting cadence, formats, content pillars, title formulas and growth momentum, shows what made their best videos work, then gives 8 titles that beat them, 6 content gaps to own, a thumbnail concept and a 30-day plan. Use this whenever the user says "analyse my competitors", "what are rival channels doing", "how do I beat this creator", "find gaps in my niche", "steal their title formulas", or pastes a competitor's titles and stats, even if they don't mention ContentIntel.
---

# ContentIntel Competitor Breakdown

Turn a rival's public performance into a plan to beat them. Use only real numbers from the data; every insight is tied to a title, a view count or a computed metric. Up to 4 competitors per analysis.

## Workflow

1. **Collect data per competitor.**
   - Best: channel name, subscribers, and 20-25 recent videos with Title | Views | Likes | Comments | Duration | Publish date (paste, CSV, or fetch if you have a YouTube data or browsing tool).
   - Minimum: the rival's best or latest title and a list of recent titles. Say that without view data you can only analyse title patterns and topics, and mark every performance claim as "not measurable from this input".
   - Ask for the user's own channel or niche (one line) and language, so the plan is tailored. If they have a competitor thumbnail image, ask for it for the visual analysis.
   - A handle alone is not data. Say so and ask for the video list, or fetch it if you can.
   - Rival subscribers unknown: view-to-sub % cannot be computed. Do not guess a subscriber count; say so and use ratios that need no subs (median and average views, views per day, engagement, comment rate, format split, cadence).
   - Data-quality check before concluding: if a rival's data looks suspiciously uniform (identical dates, durations, engagement rates or round view counts), say so first and treat every comparison as provisional until the user confirms the data was exported, not typed or estimated.
   - Figures the user gives about themselves must reconcile (for example 20% of 45,000 a month for 12 months is 1.08 lakh, not 3 lakh): flag it in one line before building on it. If region or currency is unknown and cannot be asked this turn, state the assumption (for India, rupees) and go on.
2. **Compute.** With one combined file that has a `channel` column, run `python3 scripts/channel_metrics.py <file> --group-by channel` for one report per rival; with separate files run it once per file with `--label NAME`. Run the user's own file too (`--label Me --subs <N>`) so "Me" can be a column. `--group-by` does not apply `--subs` (subscriber counts differ); add a `subs` column to the rows or quote subscribers separately. (JSON or CSV; `--help` lists columns.) It prints posting behaviour, performance, format split, growth momentum, view consistency, content pillars, breakout hits, title-pattern lift and format performance. No code available: compute with the definitions in `references/analytics-definitions.md`.
3. **Compare.** Build the side-by-side table (below). Mark the best value per row (for example bold with a check mark); when two or more values tie for best, mark them all and write "tie", and do not mark anything when all tie. Values within about 5% of each other count as a near-tie: mark none or all and say "near-tie" (this threshold is this skill's own rule, not a platform one). Mark a best value only on performance rows (views, engagement, views per day, consistency); leave Subscribers and Avg length unmarked, because bigger or longer is not better. If the script printed no value for a row (for example no content pillars with only 6 videos), write "not enough data" in that cell instead of dropping the row silently; the same goes for top posting day and posts per month when the data is too uniform to trust.
4. **Analyse and write** the report in the format below, in the language of the competitor titles.
5. **Hand off.** Offer `contentintel-title` for the 8 titles, `contentintel-thumbnail` or `contentintel-playbook` for the thumbnail concept, `contentintel-script` for the week-one video.

## Output format

**Side-by-side table** (only when 2+ competitors have data). Columns: Metric | Me | each rival (include the user's own channel as a "Me" column whenever their data exists; leave it out and say so if it does not). Rows: Subscribers, Avg views, Median views, View/sub %, Views/day, Engagement, Comment rate, Momentum, Velocity trend, Consistency, Posts/month, Avg length, Top day (a tie is shown as a tie, for example "Tue + Sat tied"). Mark the best value per row; ties are shown as ties.

**1. Channel Stats at a Glance** (rows "CompetitorName - Metric" = value, level green/yellow/red)
Cover: Subscribers, Avg views, Median views, Views-per-day (age-adjusted), View-to-sub ratio, Engagement rate, Comment rate, Growth momentum (Growing/Declining + %) with the age-adjusted velocity trend beside it, View consistency, Posts per month, Top posting day, Best format by views, Top content pillar, Avg video length. Use the computed numbers exactly.

**2. What They're Doing & How They Post** (one block per competitor)
Must cover all of: posting frequency and consistency, top day/time, whether newer videos get more or fewer views than older ones, which format (Shorts/mid/long) earns the most views with the numbers to prove it, their main 3-4 content pillars with high-performing title examples, and the psychological hook they use most (curiosity, numbers, fear, social proof, aspiration, controversy).

**3. Their Best Videos: What Made Them Work** (top 3 per competitor; label "Competitor - Title (Xk views, X% eng)")
For each: the hook type that drove clicks, the content angle, video length, whether engagement is above or below their channel average, and what it reveals about what their audience really wants.

**4. How to Beat Them** (four blocks)
- Title Formulas to Steal: decode their 3 most effective title patterns with real examples and view counts, then your adapted version of each for the user's niche.
- 8 Titles That Outperform Their Best: 8 specific titles with concrete hooks (numbers, outcomes, controversy) aimed at their highest-view content. Where a title needs a result or figure, write a placeholder such as [real figure] or [your result] for the user to fill in; never invent a result, amount or testimonial to make a title look finished. A title is publish-ready only once the placeholders hold true numbers from the user's real video.
- Content Gaps You Can Own: 6 angles they miss or do weakly, each with the exact content angle and why they cannot copy it easily.
- Thumbnail Concept: subject, expression, text overlay, colours, layout, designed to beat their style. If a thumbnail was attached, describe only what is actually visible in it before comparing.

**5. Your 30-Day Action Plan** (10 concrete items, all still to do)
Name exact posting days, specific video topics with hooks, format mix changes, one engagement experiment and one SEO move. No vague advice.

**Scores (0-100, "why" quotes real data)** (one short block per rival, each score with its quoted title or number): Title Hook Strength (quote an actual title and its views), Posting Consistency (posts/month and gap), Engagement Quality (engagement rate), Content Depth (format split and avg length), Overall Threat Level (one specific data-backed reason).

**Verdict**: red if they are hard to beat, yellow if beatable. A 7-word title naming their strength and your opening. Two sentences: their biggest strength with data, then the clearest path to beating them.

**Bottom line**: ONE video to make this week: topic, hook, format, day.

## Rules and why

- **Real numbers only.** The plan is only as good as the data. If a metric cannot be computed, say so. Never present like+comment rate as a platform-reported metric.
- **n matters.** A title pattern seen in 1-2 videos is a hint. Quote `n`.
- **Age-adjust.** A new video with fewer views is not a weaker video. The script prints momentum (raw views, newest half vs oldest half) and age-adjusted velocity (views per day, same halves) and a CAUTION line when they disagree. Report both, explain the young-video effect in one line, and call a rival "Declining" only if velocity agrees.
- **Beat, don't copy.** Titles you write must be honest about the user's real content. Do not suggest copying a rival's thumbnail, script or claims, and never fabricate results, testimonials or numbers for the user's titles. A title must promise only what the video can deliver.
- **Public data only.** Do not guess impressions, CTR or watch time for a rival's channel; they are not public. Say which signals are inferred.
- **Saturation check.** If the rival's formula is what everybody in the niche does, the gap to own is a new angle, not the same title with better numbers.
- **Region and niche.** Apply niche playbooks and posting windows only where they fit; the corpus time windows are India (IST). Compliance remarks only for regulated niches (finance, health, legal, gambling).
- **Language.** Reply in the language and script of the competitor titles and the user's own content.
- **Verify time-sensitive claims.** If a recommendation depends on a current platform rule, search or flag it as unverified.

## Which reference to read when
- `references/analytics-definitions.md`: read before quoting any metric; definitions, thresholds, score bands, how the overall is weighted.
- `references/title-and-hook-research.md`: when decoding formulas, naming hook types, writing the 8 titles, or checking saturation.
- `references/growth-benchmarks.md`: when judging CTR, AVD, Shorts behaviour, engagement bands, with confidence labels.
- `references/thumbnail-concept-guide.md`: when writing the Thumbnail Concept block.
- `scripts/channel_metrics.py`: computes every metric from a video list.

## Sibling skills
`contentintel-audit` (the user's own channel), `contentintel-title`, `contentintel-thumbnail`, `contentintel-playbook`, `contentintel-script`, `contentintel-ideas`, `contentintel-intel`, hub `contentintel`.

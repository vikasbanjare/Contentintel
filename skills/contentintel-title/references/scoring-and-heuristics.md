# Title scoring: rubric, breakdown and the offline heuristic

## Contents
- The four rubric dimensions
- Calibration anchors
- The title breakdown fields
- Curiosity gap and angle classification
- The offline CTR heuristic (what `scripts/title_score.py` does)
- Local predictor (original app only)
- Confidence notes

## The four rubric dimensions (score each 0-100)
| Dimension | Weight in the app | What it asks |
|---|---|---|
| Click chance | 1.5 | Reward pull: hook word up front, urgency, specifics, a strong angle |
| Curiosity gap | 1.5 | A specific, payable, honest gap (not vague bait, not a lie) |
| Clarity and match | 1.5 | Instantly clear what it is about; matches the actual content |
| Mobile and search fit | 1.0 | Concise, keyword early, truncation point (~40 characters) reported |

Overall = weighted average. (The lower weight on Mobile and search fit comes from a name-matching quirk in the app, so it may be incidental; weights are close enough that you can state the overall as a plain judgement if the user does not care.) For two titles, score both and name a winner.

## Calibration anchors (apply to every score)
90-100 elite, no real weakness on that dimension; 80-89 strong, one or two minor fixes; 70-79 good, clearly works, 2-3 real but fixable gaps; 55-69 mixed, notable problems; 40-54 weak, major rework; below 40 broken. Use the full range and do not cluster in the 50s-60s. Grade only the title in front of you; if a weakness was fixed, the score must rise. Give 80+ when a dimension is genuinely well executed. Low scores need a nameable problem that the issue list justifies.

## The title breakdown (report these)
- Character count, and whether it is within 60 (the app flagged "Good, under 60" versus "Long, may truncate").
- Mobile-truncated preview: show exactly where it cuts at about 40 characters (phones often truncate near there).
- Power words found (the app's sample judged 2 decent, 3+ ideal; unverified).
- Numbers present (specific or odd numbers read as concrete; see confidence notes).
- Brackets or tags such as [2026], [Step-by-Step], [Full Guide].
- Primary keyword and its position (word number and character position; is it inside the first 40 characters?).
- Curiosity-gap strength and the angle used.

## Curiosity gap and angle classification
Classify the emotional or rational angle: curiosity, fear/stakes, desire/aspiration, controversy, social proof, utility/how-to. Then rate the gap. The gap must be PAYABLE and honest: tease the outcome without lying. Clickbait that under-delivers tanks retention and trust, so score a gap that the content cannot pay off as a weakness, not a strength. When the video content is unknown, say "I cannot verify the payoff without knowing what the video delivers" and ask the one-line "what is the video about" question rather than assuming.

Test the gap: could the viewer scroll away satisfied (loop closed too early) or confused (no idea what they get)? A good gap says what the viewer gets, withholds exactly one thing.

## The offline CTR heuristic
`scripts/title_score.py` ports the app's offline scorer so titles can be screened and ranked deterministically. Base 45, then:
| Factor | Points |
|---|---|
| Length 50-70 chars | +10 |
| Length under 25 | -12 |
| Length over 100 | -8 |
| Contains a digit | +9 |
| Contains "?" | +7 |
| Bracket or parenthesis qualifier with 2+ chars | +5 |
| Power word (secret, never, always, stop, best, worst, mistake, truth, real, only, revealed, shocking, surprising, proven, ultimate, simple, instant, free) | +8 |
| Starts with how / why / what / when | +6 |
| Negative hook (mistake, wrong, fail, worst, stop, never, avoid, don't) | +5 |
| A year such as 20xx | +3 |
| Weak opener (hi, hey, hello, welcome, so, today, in this video, this is) | -14 |
| 3 or more ALL-CAPS words longer than 3 letters | -8 |
| Curiosity phrase (this is why, the reason, nobody, everyone, truth about, don't know, hidden, before you) | +6 |
Result is clamped to 12-98. In the batch ranker the app coloured 72+ green, 50-71 yellow, below 50 red; its single-title predictor used 70+ and 45+.

Limits to say out loud when you use it:
- It is a surface screen on English words. It cannot see meaning, niche, the video's payoff or truthfulness, and it will under-score Hindi, Hinglish and other languages. Plural forms such as "mistakes" do not match the "mistake" pattern. Use it to order candidates, never as a CTR prediction.
- Its "ideal length 50-70" conflicts with the research guidance of titles at or under 60 characters and the keyword inside the first 40. Prefer the research guidance and treat the heuristic's length bonus as a rough default.
- Always follow the script's output with your own judgement of the four rubric dimensions; where they disagree, explain why you overrode the screen.

## Local predictor (original app only)
The app also offered an opt-in small browser model that returned a 0-100 "predicted click-through appeal" with a 12-word reason. It is not part of this skill: a model's guess without data is no better than the rubric. If the user has real analytics (impressions, CTR), use those instead and say so.

## Confidence notes
- "Numbers boost CTR about 36%" appears in a code comment for the heuristic and "numbers boost clicks 15-25%" in a sample report string. They disagree and cite no study: treat both as unverified and do not quote a figure to the user. The qualitative claim (a specific number plus a timeframe or stake reads as concrete and credible; odd/specific numbers tend to out-click round ones) is the research guidance; also unverified as stated.
- The CTR benchmark for YouTube (about 4-6% average, 7%+ excellent; below 2% means a thumbnail or title problem) is practitioner-level and unverified.

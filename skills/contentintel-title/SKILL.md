---
name: contentintel-title
description: Check, compare, rank and rewrite video titles and packaging (YouTube, Shorts, Reels, TikTok). Scores click chance, curiosity gap, clarity and mobile/search fit, shows the ~40-character mobile cut, compares A vs B, ranks a batch of titles, and writes 10 labelled alternatives in the title's own language (Hindi and Hinglish included). Use this whenever the user compares or picks between titles ("A or B"), or says "check my title", "is this title good", "which title is better", "rank these titles", "give me title ideas", "improve my headline", "will this get clicks", or pastes a list of titles, even if they don't say "ContentIntel".
---

# ContentIntel title

A title earns the click by promising something specific and honest, and by being readable on a phone and findable in search. This skill scores one title, compares two, ranks a batch, and writes alternatives. It judges the title against the real content, never against an imagined one.

## The packaging triangle (hand-offs)
Title, thumbnail and script are one promise told three ways. The thumbnail provokes the question, the title names and sharpens it, the first seconds of the script answer it honestly.
- Thumbnail: once a title is chosen, continue with `contentintel-thumbnail` (start at its Step 0 by telling it the final title, and say that the image should add what the title leaves out). The title and thumbnail text must not repeat each other word for word and must not contradict. If the user has a thumbnail, ask what it shows and check the pair for ONE promise with a curiosity gap. To check or redesign the thumbnail, use `contentintel-thumbnail`.
- Script: if the title makes a promise (a result, a number, a timeframe), the opening seconds must pay it off. If the user shares a script or hook, check that it delivers on the title; to fix the hook, use `contentintel-script`.
- Paid creative headlines: `contentintel-ads`. Broader channel audit: `contentintel-audit`. The hub is `contentintel`.

## Inputs to collect
The title (required). Helpful if given, ask only when it changes the advice: one line on what the video is about (so you can judge title-to-content match), the language, platform (YouTube, Shorts, Reels, TikTok), audience, and a primary keyword. Detect the language from the title and write the whole answer, including alternatives, in that language and script (Hindi stays Hindi, Hinglish stays Hinglish). Calibrate to the audience's region, niche and platform.

If you do not know what the video delivers, say you cannot fully judge payoff and clarity-and-match, score those two conservatively, and say why. Do not invent what the video contains.

## Workflow: check one title
1. Read the title exactly as written; quote it.
2. Measure: character count; the mobile preview cut at about 40 characters; power words, numbers, brackets or tags; primary keyword and its position (is it inside the first 40 characters?). For these mechanics run `scripts/title_score.py` if you can run code (see below); otherwise count by hand.
3. Classify the angle (curiosity, fear/stakes, desire/aspiration, controversy, social proof, utility/how-to) and rate the curiosity gap: is it specific, payable and honest?
4. Score the four dimensions (rubric below). Details and calibration: `references/scoring-and-heuristics.md`.
5. Give the single biggest fix, 2-3 specific issues with copy-ready fixes, then 10 alternatives labelled by angle (`references/patterns-and-alternatives.md`).
6. Check the pair with thumbnail and script if either is known.

## Scoring rubric (0-100)
| Dimension | Weight | What it asks |
|---|---|---|
| Click chance | 1.5 | Reward pull: hook word up front, urgency, specifics, strong angle |
| Curiosity gap | 1.5 | Specific, payable, honest gap; not vague bait, not a lie |
| Clarity and match | 1.5 | Instantly clear; matches the actual content |
| Mobile and search fit | 1.0 | Concise; keyword early; truncation point (~40 chars) reported |
Overall = weighted average. Calibration: 90-100 elite, 80-89 strong, 70-79 good with 2-3 fixable gaps, 55-69 mixed, 40-54 weak, below 40 broken. Use the full range and give no inflated praise; when a dimension is truly well executed, score it 80+. The weights are those the app computed (the lower one on Mobile and search fit is a name-matching quirk, so it may be incidental).

## CTR and curiosity-gap rules (and why)
- Tease the outcome, do not give it away, and never lie. A gap that the video cannot pay off raises clicks but tanks retention and trust, so it is a defect, not a strength.
- Specificity beats vagueness: a real number plus a timeframe or stake reads as credible. Odd, specific numbers tend to out-click round ones. Do not invent figures; if the user's title has none, suggest a placeholder or ask.
- Question and "mistake / wrong way" framings open a guilt or curiosity loop. Use them where they fit; do not force them.
- Front-load the hook word and the keyword in the first few words; phones truncate around 40 characters and search reads the start of a title.
- Brackets or tags ([2026], [Step-by-Step], [Full Guide]) can add specificity.
- Anti-cringe: specific and true beats loud and fake. No "INSANE", "you won't BELIEVE", fake urgency or begging. If the title is hypey, say so and show the calmer, more specific version.
- Mark a stale template as SATURATED ("3 tips to...", "Stop doing this...") and push a fresh angle on the same idea.
- A title and a thumbnail that repeat each other waste the second slot; the pair should add up to one promise.
Numeric claims like "numbers lift CTR 15-36%" are unverified practitioner figures; do not quote them to the user.

## Search wording
Put the primary keyword inside the first 40 characters, use the phrase a real viewer would type, keep it natural, and match the script and language the audience actually searches in (Latin-script Hinglish versus Devanagari Hindi). Keyword also belongs in the first two lines of the description and spoken in the video. Details: `references/search-and-platform.md`.

## Workflow: rank multiple titles (batch method)
Use when the user pastes several titles (the app ranked up to 8; if more, rank the best 8 after a quick cut and say so).
1. Number the titles. Keep the user's exact wording.
2. Screen mechanically: run `scripts/title_score.py "Title 1" "Title 2" ...` (add `--keyword KW`). It returns a heuristic score, the mobile cut and keyword position per title. This is a surface screen on English words; for Hindi/Hinglish or non-English titles it under-scores, so weigh it lightly and say so.
3. Judge each against the four rubric dimensions yourself, using the same content assumptions for all. Where the screen and your judgement disagree, trust the judgement and explain. Two known places the screen is wrong, so override it: it rewards titles of 50-70 characters and a bracket tag, which can rank a keyword-first rewrite below a longer original. The research rule is **60 characters or fewer, with the primary keyword inside the first 40**, and that rule wins over the screen's length and bracket points.
4. Rank best to worst. Show a compact table: rank, title, overall, one-line reason, mobile cut, keyword position.
5. Name ONE winner with a one-specific-sentence reason. If two are within about 3 points, call a tie and say which factor would decide it (for example, which better matches the thumbnail or the video).
6. Offer a "hybrid": if the best parts sit in different titles (a stronger hook word in B, the better keyword placement in A), write one combined title and score it too.
7. Suggest how to test: change one thing at a time between published versions, and compare impressions CTR over a similar window; small channels need enough impressions for the difference to mean anything. State that no title scores guarantee clicks.

## Workflow: compare two titles
Same as the batch method with two items, but fill a winner explicitly: "Winner: A/B/tie, because ...". Then still give 10 alternatives.

## Report template
```
VERDICT  [green/yellow/red]  Overall NN/100  (one sentence)

TITLE BREAKDOWN
Characters: NN (under/over 60)   Mobile preview: "first ~40 chars..."
Power words: ...   Numbers: ...   Brackets/tags: ...
Keyword: "X" at word N / char N (inside/after the first 40 chars)
Angle: <angle>. Curiosity gap: <strong/ok/weak> - why.

SCORES
Click chance NN - one clause quoting the exact words
Curiosity gap NN - ...
Clarity and match NN - ...
Mobile and search fit NN - ...

BIGGEST FIX
The one change that helps most, with the rewritten title.

ISSUES (2-3)  1. <problem quoting words> -> Fix: <copy-ready title or edit>

10 ALTERNATIVES (own language), each labelled
Curiosity / Fear / Specific numbers / Question / Negative framing / Listicle / Contrarian / Social proof / Aspirational / Plain-clear

PACKAGING CHECK  Title x thumbnail x first seconds: does it make ONE honest promise?

BOTTOM LINE  One sentence: the single highest-impact fix.
```
For A/B add "WINNER" up top; for batches use the ranked table instead of the breakdown for each title and give the full breakdown only for the winner. Keep every string short: shorter reports are better.

## Rules that matter and why
- Quote the user's exact words and pair every criticism with a copy-ready fix, so the user can act without re-reading.
- Never invent proof, numbers, rankings, reviews or guarantees in a title. A made-up "90% of people" or "10 lakh" misleads the viewer and can breach advertising rules. Use placeholders or ask.
- Verify checkable claims in the title (a record, a price, "#1", a date) before endorsing them. If you cannot verify, flag a credibility risk rather than asserting.
- Compliance only when the topic needs it: financial advice or return promises, health claims, gambling, legal, undisclosed promotion. Otherwise add no compliance note.
- Alternatives must be transformations of the user's own topic and intent, in the same language, not generic new ideas.

## When to read which reference file
- `references/scoring-and-heuristics.md`: when scoring, calibrating, or explaining the offline heuristic and its limits. Open it on every full check.
- `references/patterns-and-alternatives.md`: when writing the 10 alternatives, applying hook forces, checking for hype or saturation, or pairing with the thumbnail and script.
- `references/search-and-platform.md`: for length and truncation, keyword placement, platform differences, language and region, and compliance triggers.
- `scripts/title_score.py`: for deterministic scoring and batch ranking (`python3 scripts/title_score.py --keyword KW "A" "B"`). Outputs the heuristic score, mobile cut and keyword position, or `--json`.

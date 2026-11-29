# Rubric, weights, calibration and report template

## Contents
1. The 8 dimensions
2. Weights and the overall score
3. Score calibration
4. Verdict level
5. Retention curve and beat sheet
6. A/B comparison
7. Conciseness rules for the report
8. Full report template
9. Worked example (from the app's sample)

## 1. The 8 dimensions (score each 0-100)
| # | Dimension | What it measures |
|---|---|---|
| 1 | Hook strength | First 1-3s: specificity, speed, tension, clarity. Generic or slow opener = fail. |
| 2 | Retention / open loops | Loops opened and paid; re-hook every 3-5s; no 4+ line flat zones. |
| 3 | Value & payoff timing | First real value by about 20-30%; value keeps stacking, not back-loaded. |
| 4 | Pacing & delivery | Spoken cadence, varied sentence length, filler cut, length fits platform. |
| 5 | Emotional arc | State changes and contrast vs a flat monotone read. |
| 6 | Shareability (STEPPS) | Which share/save levers it triggers; which are missing. |
| 7 | CTA | One specific CTA tied to the payoff, well placed. |
| 8 | Audience & platform fit | Authentic to the content's own language, audience and platform. |

In the report, list the dimensions in weight order (the order used in SKILL.md); this table keeps the app's original numbering.

The app's live report used a five-dimension shortlist (Hook strength, Retention / open loops, Pacing & delivery, Emotional arc, CTA) because of a token cap. In a conversation there is no such cap: score all 8, but if the user wants a quick check, lead with the five heaviest and fold the rest into one line.

## 2. Weights and the overall score
The app does NOT trust a gut-feel overall. It computes the headline as a weighted mean of the dimension scores, so fixing a weak dimension mechanically raises the overall. Creators control hook, retention, value and CTA the most, so those weigh most.

| Dimension | Weight |
|---|---|
| Hook strength | 3 |
| Retention / open loops | 2.5 |
| Value & payoff timing | 2 |
| CTA | 1.5 |
| Audience & platform fit | 1.5 (default weight for any dimension not named below) |
| Pacing & delivery | 1 |
| Emotional arc | 1 |
| Shareability (STEPPS) | 1 |

Overall = round( sum(weight x score) / sum(weight) ), clamped to 0-100. With all 8 scored, the weights sum to 13.5. If you score only a subset, divide by the weights of the ones you scored. Show the arithmetic in one line if the user asks how you got the number. A tiny helper that does this exists at `scripts/overall.py`.

## 3. Score calibration
Use the FULL 0-100 range. Do not cluster in the 50s-60s.
- 90-100: elite, no real weakness on that dimension.
- 80-89: strong, one or two minor fixes from excellent.
- 70-79: good, clearly works, 2-3 real but fixable gaps.
- 55-69: mixed, notable problems.
- 40-54: weak, major rework.
- Below 40: broken.
Grade ONLY what is on the page right now. If a previously weak element (hook, pacing, CTA) has genuinely been fixed, that dimension's score must rise to match; never anchor to an earlier impression. When a dimension is genuinely well executed, score it 80+; do not withhold high marks out of habit. Reserve low scores for real, nameable problems, and when you give one, the issue you list must justify it. No inflated praise: if the script is a 52, say 52.

## 4. Verdict level
- green: ready to post, only polish left (typically overall 80+).
- yellow: works but has real, fixable gaps (typically 55-79).
- red: fix before posting (typically below 55, or a hook that is an automatic fail).
Give a short verdict title ("Strong hook, soft middle") and a 1-2 sentence summary. The bands are a guide, not a formula; an automatic-fail hook can justify red even if other dimensions score well.

## 5. Retention curve and beat sheet (always include for a script)
- GRAPH: a predicted attention curve with 6-10 points across the runtime. The value dips at slow, confusing or low-tension moments and is lowest at the predicted drop-off. In a text reply, render it as a small table or a one-line sparkline, for example:
  `0:00 Hook 90 | 0:08 Setup 70 | 0:16 Proof 52 (dip) | 0:25 Turn 74 | 0:35 Payoff 80 | 0:42 CTA 66`
- BEATS: the script split into labelled beats (HOOK, CONTEXT/SETUP, PROOF, TURN, PAYOFF, CTA). Each beat has the ACTUAL line text, a level (green strong / yellow ok / red weak), and an optional one-line note. The graph labels and the beats must line up in order.
- These are predictions from the text, not measured analytics. Say so once.

## 6. A/B comparison (two versions)
Compare Version A and Version B across hook, retention and CTA. Name a clear winner (A, B or tie) and give the single specific reason. Omit the winner field entirely for single-script checks.

## 7. Conciseness rules (the app's, still good)
Quick pre-publish feedback, not an essay. Every string is one short sentence (about 18 words or fewer). Score reasons are one clause quoting the exact words. Never make the same point in two places. Quote the creator's exact words; pair each criticism with a one-line copy-ready fix in the creator's own language. The bottom line is one honest sentence naming the single highest-impact change. Rewrites and hook blocks are the exception and may be longer.
Language law: the whole report, including verdict, reasons, rewrites and the bottom line, is in the language and script of the submitted content (Hindi stays Hindi, Hinglish stays Hinglish, Spanish stays Spanish). Only default to English when the content is English.
Compliance: add a regulatory or disclaimer note ONLY when the topic genuinely needs one (financial advice, health claims, legal, gambling, paid promotion). Do not add compliance notes to ordinary content.

## 8. Full report template
```
# Script report

VERDICT: [green|yellow|red] - [short title]
OVERALL: [n]/100 - [one-line summary]
Detected: [language] | [niche] | [platform] | [audience] | [words] words, about [s]s

## Scores
| Dimension | Score | Why (quote the line) |
| Hook strength (w3) | n | ... |
| Retention / open loops (w2.5) | n | ... |
| Value & payoff timing (w2) | n | ... |
| CTA (w1.5) | n | ... |
| Audience & platform fit (w1.5) | n | ... |
| Pacing & delivery (w1) | n | ... |
| Emotional arc (w1) | n | ... |
| Shareability / STEPPS (w1) | n | ... |

## Your hook
Type: [family]. Forces: [which of the 5]. Axes: specificity / speed / tension / clarity. Missing stage: [if any]
[1-2 sentences on why it works or fails]
3 rewrites (same language as the script, ready to record):
1. Minimal rewrite (same structure, punchier words): "..."
2. New angle (different hook type): "..."
3. Pattern interrupt (most disruptive, still true): "..."

## Retention curve
[6-10 labelled points; mark the predicted drop-off line]

## Beat sheet
| Time | Beat | Line | Level | Note |

## What we found
- red: [exact quote] -> [fix]
- yellow: ...
- green: ...
(max 3 to 5 items; worst first)

## Weakest lines, rewritten
Before: "..."  After: "..."

## CTA
Current: "..." Stronger: "..."

## Facts to verify
[claims that need a source or were checked; see rewrite-and-factcheck.md]

## Bottom line
[One sentence: the single highest-impact fix.]
```

## 9. Worked example (shape only, from the app's sample report)
OVERALL 73/100, "Strong hook, soft middle". Scores: Hook strength 84, Retention / open loops 58, Pacing & delivery 69, Emotional arc 54, CTA 62. Biggest fix: cut the proof section in half, lead with the result, drop the setup list, because that is the only stretch where predicted retention falls.
Sanity check: with the weights above, those five score (3x84 + 2.5x58 + 1x69 + 1x54 + 1.5x62) / 9 = 68, not 73. The sample's 73 is a static illustration that does not follow the weights, so always compute the overall rather than copying it.

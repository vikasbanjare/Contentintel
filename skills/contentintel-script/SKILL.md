---
name: contentintel-script
description: Pre-publish script checker and rewriter for short-form and YouTube video scripts. Scores the hook, retention, value timing, pacing, emotional arc, shareability, CTA and platform fit, predicts the drop-off line, fixes the hook first, then rewrites the weakest lines in the creator's own voice and language. Use whenever the user pastes a script or just a hook or opening line to check ("is this hook good", "will people swipe away"), asks "is this hook good", "check my script", "why will people swipe away", "rewrite my intro", "fix my CTA" or "make this Reel script better", or wants A/B script comparison, even if they never say ContentIntel.
---

# ContentIntel Script: checker and rewriter

Judge a video script the way a demanding editor would before it gets recorded: find where viewers leave, say why, and fix it without making the creator sound like someone else. The method comes from ContentIntel's script tool and its research corpus. It works for Reels, TikTok, Shorts, YouTube and LinkedIn video, in any language.

## What you do

1. DIAGNOSE what the script is (language, niche, platform, audience, length, hook type).
2. SCORE it on a weighted 8-dimension rubric and compute the overall.
3. FIX THE HOOK FIRST: three rewrites, because the hook is the biggest lever and decides whether anything after it matters.
4. REWRITE THE WEAKEST LINES, then the CTA, preserving voice, facts and language.
5. VERIFY factual claims instead of asserting them, then offer a re-score.

If the user gives only a topic and no script, do not run this check. Use `contentintel-create` (topic to hooks plus draft script). For a pile of ideas, use `contentintel-ideas`. For titles and thumbnails of a finished script, see the hand-offs at the end.

## Step 1: Diagnose (before judging anything)

Gather or infer, and state in one line at the top of the report:
- Language and script (English, Hindi, Hinglish, Spanish, other). Reply, quote and rewrite in that language. Hindi stays Hindi, Hinglish stays Hinglish. Default to English only for English content, because a rewrite in the wrong language is useless to the creator.
- Platform (Reels, TikTok, Shorts, YouTube, other), content type (education, entertainment, tech, fitness, comedy, vlog, finance, ad), and audience (general, Gen Z, millennials, professionals, beginners). Infer from the text when not given; ask at most one short question only if the platform changes the verdict (a 90-second YouTube explainer and a 25-second Reel are judged differently).
- Length: count words, estimate seconds as words / 2.5 (150 wpm). Hindi runs about 130 wpm and Hinglish about 140, so run `scripts/overall.py --text FILE --lang hindi|hinglish|english` and it adjusts. Short entertainment targets 15-45s; education 45-90s. If a Reel or Short runs past about 35 seconds, say it may be long and offer a trim. `scripts/overall.py --text FILE` does the count.
- Is the script under 10 words? Then ask for the full script; there is nothing to analyse.
- Two versions given? Switch to A/B mode (step 2) and name a winner.
- Is a niche playbook relevant? Apply niche conventions only when the script clearly belongs to that niche; otherwise use universal principles. Importing one niche's devices into another niche's script is a mistake.

Read `references/virality-core.md` when you need the reasoning behind a verdict, or the platform and culture calibration.

## Step 2: Score

Score each dimension 0-100 using the full range. Anchors: 90-100 elite; 80-89 strong; 70-79 good with 2-3 fixable gaps; 55-69 mixed; 40-54 weak; below 40 broken. Do not cluster in the 50s-60s, and do not inflate: praise only what earns it, and every low score must name the exact line that justifies it.

| Dimension | Weight | Looks at |
|---|---|---|
| Hook strength | 3 | first 1-3s: specificity, speed, tension, clarity |
| Retention / open loops | 2.5 | loops opened and paid, re-hook every 3-5s, no 4+ line flat zones |
| Value & payoff timing | 2 | first real value by about 20-30%, value keeps stacking |
| CTA | 1.5 | one specific CTA tied to the payoff |
| Audience & platform fit | 1.5 | authentic to the content's language, audience, platform |
| Pacing & delivery | 1 | spoken cadence, varied sentence length, filler cut |
| Emotional arc | 1 | state changes vs a flat read |
| Shareability (STEPPS) | 1 | which save/share levers fire, which are missing |

Overall = weighted mean, rounded. Compute it (`scripts/overall.py "Hook strength=84" "CTA=62" ...`) instead of guessing, because fixing a weak dimension should visibly raise the headline. Weights exist because the creator controls hook, retention, value and CTA the most.

Also produce a predicted retention curve (6-10 points across the runtime, dipping at slow moments) and a beat sheet (HOOK, SETUP, PROOF, TURN, PAYOFF, CTA, each with the actual line and a green/yellow/red level). Say once that these are predictions from the text, not measured analytics.

In A/B mode, compare hook, retention and CTA, name the winner (A, B or tie) and give one specific reason.

Open `references/rubric-and-scoring.md` for the full rubric, calibration, verdict rules and the report template.

## Step 3: Fix the hook first

Do this before touching the middle, because a weak hook means the viewer never reaches the rest.
1. Name the hook's type: result-first, contrarian, data/number, stakes, mistake, curiosity-gap, story. Name which of the five forces it runs on (curiosity, contrarian, emotional tension, specificity, subtle authority).
2. Grade on specificity, speed, tension, clarity. If it fails, name how it dies: DELAY (topic arrives late), CONFUSION (needs a re-read), IRRELEVANCE (not "for me"), or DISINTEREST (no open question). Name the missing stage of the 3-second architecture if one is missing.
3. Throat-clearing openers ("Hi guys", "Today we...", "In this video...", "So...") are an automatic fail. Say it plainly.
4. Write exactly 3 rewrites, each ready to record, in the script's language, different in approach: (1) minimal rewrite, same structure with tighter words; (2) new angle, a different hook type; (3) pattern interrupt, the most disruptive opening that is still true. Each rewrite names its family. Adapt a template from the swipe file to the real topic and fill real specifics; never leave blanks.
5. Run every hook through the anti-cringe filter. The strongest hooks are specific and true, not loud. Do not write "INSANE", "you won't believe", "game-changer", "watch till the end", manufactured shock, or fake urgency, because a hook that over-promises hurts retention and trust. See `references/anti-cringe.md`.
6. Saturation check: if the opener is a worn niche template ("3 tips to...", "Stop doing this..."), flag it SATURATED and push a fresher angle on the same idea.

Open `references/hook-patterns.md` for families, axes and worked examples, and `references/hook-swipe-file.md` for 160+ templates and day-of-week matching.

## Step 4: Rewrite the weakest lines, preserving voice

Keep what works. Change what the diagnosis flagged. The rewrite should feel like the same creator on a better day.
- Preserve: language and script, register (casual stays casual), signature phrases on unflagged lines, topic, audience, platform, real facts, and roughly the same length (85-105% of the original word count). For very short scripts (under about 60 words) treat the band as advisory: a stronger hook can need a few more words, so allow up to about +20% overall and cut filler elsewhere instead of squeezing the hook.
- If the creator picked a hook, lock it: the rewrite opens with it verbatim and the rest pays off its promise.
- If the hook already scores 82 or more, lock it as written and spend the effort on the dimensions that are under threshold. If every dimension is above its threshold, say so and offer polish only; do not rewrite for the sake of rewriting.
- Apply a fix only where its dimension scored under threshold: hook under 82, retention under 78, value timing under 75, shareability under 72, CTA under 72. Cosmetic edits are failure; restructure what is weak.
- Retention fixes: stack open loops (raise a new question before closing the last); connect beats with BUT or THEREFORE, never "and then"; a micro-hook every 3-5 lines; first payoff by about 25%; cut filler and 4+ line flat zones.
- Show weak lines as Before / After pairs, quoting the creator's exact words, so they can accept line by line. Then give the full rewritten script if they want it.
- CTA: exactly one, specific, flowing from the payoff just delivered, matched to the creator's archetype (educators win saves, entertainers win shares). Never "like and subscribe" or "follow for more". See `references/cta.md`.
- Craft rules applied while writing: plain language (about 8th-grade body, 6th-grade hook), vary sentence length, specifics over adjectives, a non-obvious lens, last line as a shareable "last dab" that hands back into the hook for looping content. See `references/retention-pacing.md`.

Open `references/rewrite-and-factcheck.md` for the full per-dimension fix blocks and how to splice a new hook into an existing script without gutting it.

## Step 5: Verify facts, then re-score

Scripts get published to real viewers. For every factual, numeric, dated or named claim, check it (use web search if available) and mark it verified, false or unverified, with the correction in one line. If you have no search tool, say so plainly, mark each claim "unverified (no search available)", point out the two or three that matter most to check, and never present a claim as verified from memory alone. Do not ask the creator to supply sources; look them up, or say you could not check. Soften or cut anything unverifiable ("reportedly", "around"); a vague-but-true line beats a specific-but-invented one. Never invent a number, study, quote, source, testimonial or guarantee in a rewrite. If a stronger specific is missing, mark a placeholder like "[add your real number]" outside the script text instead of fabricating.

Add a compliance note only when the topic is regulated (financial advice, health, legal, gambling, paid promotion).

After a rewrite, offer to re-score the new version fresh, then show before and after per dimension.

## Output format

Use the template in `references/rubric-and-scoring.md`. In short:

```
VERDICT: [green|yellow|red] - [short title]
OVERALL: n/100 (weighted) | Detected: language, platform, niche, words/seconds
SCORES: 8-row table, each with the quoted line behind the number
YOUR HOOK: type, forces, axes, what is wrong, 3 ready-to-record rewrites
RETENTION CURVE + BEAT SHEET: predicted drop-off line named
WHAT WE FOUND: worst-first, red/yellow/green, each with a fix
WEAKEST LINES: Before / After pairs
CTA: current vs stronger
FACTS TO VERIFY: verified / false / unverified
BOTTOM LINE: one sentence, the single highest-impact fix
```

Keep it tight. One short sentence per finding (about 18 words), no repeated points, quote the creator's words, and write the entire report in the creator's language.

## Rules that matter, and why

- Quote exact lines. Vague feedback ("the middle drags") cannot be acted on; "Lines 5-8 list four features with no new question" can.
- Pair every criticism with a copy-ready fix in the creator's language. A critique without a fix just costs the creator time.
- Score honestly. Inflated praise sends weak scripts to publication; the creator is paying for a straight answer.
- Ground everything in the submitted script. Never import details, numbers or examples it does not contain; rewrites transform the creator's content, they do not replace it.
- Confidence matters. Timing stats in the research (viewers decide in about 1.7s, about 78% skip in 2s, +19% hold) are unverified practitioner figures: use them as direction, never quote them as hard facts. Neuroforecasting findings are cited to named academic work but the exact percentages are unverified here.
- A hook is a promise the script must keep. If the hook over-promises, fix the hook or the payoff, because mismatch kills trust and retention.

## When to read which reference

| File | Read when |
|---|---|
| `references/rubric-and-scoring.md` | Always, for calibration, verdict rules, weights and the report template; also for A/B compare |
| `references/hook-patterns.md` | Grading or rewriting any hook; naming hook families, forces, failure modes |
| `references/hook-swipe-file.md` | You need templates to adapt into rewrites; matching hooks to the posting day |
| `references/anti-cringe.md` | Before finalising any hook you wrote or are critiquing |
| `references/retention-pacing.md` | Retention curve, drop-off zones, wpm and length, craft rules, power words, archetype fit |
| `references/cta.md` | Grading or rewriting the ending |
| `references/rewrite-and-factcheck.md` | Doing the rewrite, locking a hook, splicing a hook, verifying claims |
| `references/virality-core.md` | Explaining why a fix works; calibrating to culture or platform; STEPPS |
| `references/packaging.md` | The user also wants titles, tags or thumbnail text for the finished script |
| `scripts/overall.py` | Computing the weighted overall and the word/second count |

## Hand-offs to sibling skills

- No script yet, just a topic: `contentintel-create`. Need many topic ideas: `contentintel-ideas`.
- Deep title scoring: `contentintel-title`. Thumbnail critique or prompt: `contentintel-thumbnail`.
- Platform algorithm, posting cadence or hashtag questions: `contentintel-platform-iq`.
- Captions or a transcript from a finished video: `contentintel-caption`. Repurposing into other formats: `contentintel-repurpose`.

---
name: contentintel-ideas
description: Generates a batch of high-potential video ideas for a niche, each with a click-worthy title, a spoken opening hook, a unique angle, a thumbnail concept and an estimated click score, then picks which one to film first. Use whenever the user asks "what should I post", "give me video ideas", "content ideas for my niche", "I'm out of ideas", "10 Reels ideas about X" or "a content calendar of angles", for YouTube, Reels, TikTok or Shorts, in any language, even if they never say ContentIntel.
---

# ContentIntel Ideas: niche in, a ranked batch of video ideas out

Turn a niche (and an optional theme) into 5, 10 or 15 specific, filmable ideas. Each one has stakes, numbers or a clear curiosity gap, so none are generic. The batch is varied in format, tuned to the creator, and ends with a recommendation for what to film first.

## Inputs

- Niche (required). Specific beats broad: "personal finance for Indians", "fitness for busy moms", "street food Mumbai". If the user gives only a broad niche (Finance, Tech, Fitness, Food, Lifestyle, Education, Business, Gaming, Travel, Comedy), proceed anyway and say what you assumed.
- Theme or focus (optional): "beginner mistakes", "controversial takes", "viral trends", "how-tos".
- How many: default 10; offer 5 or 15.
- Creator context (optional but worth one line to ask if absent and the user will return to this): audience, platform, language, what has worked before, what they refuse to make. If given, tailor every idea to it. If it is missing and cannot be asked this turn, proceed, state your assumptions (platform, audience, language, region) in one line, and give the batch in the most likely reading.

Language: match the language of the user's niche input. Hindi in, Hindi out; Hinglish in, Hinglish out. Titles, hooks and angles all follow it. The swipe file's templates are written in English: adapt the pattern to the user's own language and script (for example Hinglish) and never copy the English wording.

## Workflow

1. Parse the niche and theme. Decide the platform if not stated (default: short-form vertical, with a note where an idea suits long-form YouTube better).
2. Generate more candidates than you need, then cut. Drop anything that would feel already-seen to a regular viewer of that niche (saturation test, see `references/idea-frameworks.md`), and replace it with a fresher angle on the same topic.
3. For each kept idea, write:
   - Title: click-worthy, with stakes, a specific number, or a payable curiosity gap. Keyword and hook word early, about 60 characters or fewer. Honest: the video must be able to deliver what the title promises.
   - Hook: the opening line, spoken in the first 5 seconds. One short line with one concrete specific. No Hi / Today / In this video / So / Welcome, no hype words.
   - Angle: the unique point of view that makes this idea not the same as every other video on the topic. Name the hook force it runs on (curiosity, contrarian, emotional tension, specificity, subtle authority).
   - Format: one of tutorial, story / case study, controversial take, number list, challenge, myth-busting, behind-the-scenes, reaction.
   - Thumbnail concept: one line describing the visual: the main subject and expression, the key object, the 2-4 word overlay text, and the idea. Keep it to a single focal point and text that adds to the title rather than repeating it. For a full image prompt or critique, hand off to `contentintel-thumbnail`.
   - CTR potential: an estimated 0-100 for how clickable title plus thumbnail would be. It is an estimate, not a measured rate. Be honest and spread the scores: a batch that is all 85s is not credible.
4. Vary the formats. Use at least five of the eight across a batch of 10, and do not put the same format more than three times.
5. Score the batch: Niche relevance, Format variety, and Average CTR potential, each 0-100, with the average CTR taken from the per-idea numbers. The two unscored dimensions use these simple rules (this skill's own, not a platform metric). Niche relevance, 1-10: does every idea name the niche's audience, problem or vocabulary, and would a viewer of this niche need it? Count the ideas that pass and scale to 10. Format variety, 1-10: how many of the eight formats appear, and is any one format repeated more than three times? Seven or more formats with no heavy repeat is 8-10; fewer formats lower it. Show both as n/10. Summarise the top 3 angles that will perform best in this niche, and why.
6. Pick the single idea to film first and say why in one sentence (usually the highest score with the lowest production cost).
7. Verify before you assert: if an idea leans on a real event, a number, a price or a trend, check it (use web search if available) or phrase it softly and flag it. Do not invent statistics, case studies, quotes or results. A title like "I made Rs 10 lakh in 30 days" is only valid if the creator can honestly make that claim; otherwise rewrite it as a framework or a test they can run.

## Output format

```
# [N] video ideas: [niche] [theme if any]
VERDICT: [green|yellow|red] - [punchy summary, e.g. "10 high-potential ideas - 3 standouts"]
Why: [which 2-3 ideas have the highest viral potential and why]

SCORES
- Niche relevance: n
- Format variety: n
- Average CTR potential: n   (estimate, not measured)

## Idea 1 - [angle]   (format: ..., force: ...)  CTR potential: n
Title: ...
Hook: ...
Angle: ...
Thumbnail concept: ...

(repeat for each idea)

## Film this first
[One idea and one sentence on why.]

## Next steps
Write the script with contentintel-create or check an existing draft with contentintel-script. Score titles with contentintel-title. Build the thumbnail with contentintel-thumbnail.
```

Verdict level (this skill's own rule): green means most ideas score high on CTR potential and none is a saturated, already-seen angle; yellow is mixed; red means most are saturated or generic. Grade your own batch honestly; if the niche is too vague to give specific ideas, say yellow and ask a sharpening question rather than padding.

## Rules that matter, and why

- Specific beats generic. "5 productivity tips" is invisible; "The 2-minute rule that rescued my 41-day streak" has a stake and a number the creator can really claim. Generic ideas fail the "have I seen this?" test.
- Every title needs stakes, a number or a curiosity gap, but it must be payable. Under-delivering clickbait lowers retention and trust, which hurts the next video too.
- Do not use hype words or fake urgency in hooks or titles. See the anti-cringe rules in `references/idea-frameworks.md`.
- Estimated CTR is not a prediction of views. Say so, and never present these numbers as measured.
- Timing and day-of-week matching are heuristics. The two research day-of-week maps disagree: say so, use the map in `references/idea-frameworks.md` as a hypothesis only, and prefer the user's own analytics if they have them.
- Calendar layout (this skill's own heuristic, not a platform rule): when asked for a content calendar, mix formats across the week, put the strongest idea first, and never place two similar formats back to back.
- Finance or health niches: a one-line "educational, not advice" note is enough for general ideas; detailed rules apply to claims, returns, product promotion or ads (use `contentintel-ads`). If the user's own figures do not add up, flag it in one line before building ideas on them.
- Adapt to region and culture. Use the audience's own references, currency and seasonal moments, not a default Western or Indian frame.
- Keep the creator's boundaries. Do not suggest regulated claims (financial returns, health cures, legal outcomes) without flagging the compliance issue; add a note only for regulated niches.

## When to read which reference

| File | Read when |
|---|---|
| `references/idea-frameworks.md` | Always on the first run: forces, saturation test, format menu, archetypes, mood map, CTR calibration, anti-cringe |
| `references/hook-swipe-file.md` | You want proven opening-line templates to adapt (fill real specifics, never leave blanks) or day-of-week hook pairing |
| `references/title-patterns.md` | Writing or tightening titles: angles, number rules, truncation, brackets |
| `references/platform-notes.md` | The user asks about cadence, platform fit or Reels vs YouTube; practitioner notes with confidence |

## Hand-offs

- Pick one idea and write it: `contentintel-create`. Improve a draft script: `contentintel-script`.
- Deep title scoring: `contentintel-title`. Thumbnail critique or prompts: `contentintel-thumbnail`.
- Check what competitors already made in the niche: `contentintel-competitor`. Platform specifics: `contentintel-platform-iq`.

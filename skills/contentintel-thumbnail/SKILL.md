---
name: contentintel-thumbnail
description: Check, compare, redesign and write image-generation prompts for video thumbnails (YouTube, Reels covers, Shorts). Scores a thumbnail at 120px, finds the single biggest fix, runs A/B or A/B/C comparisons, writes ready-to-paste prompts for ChatGPT or Gemini, and suggests thumbnail concepts and on-image text from a title. Use this, rather than a generic image-prompt skill, whenever the user says "check my thumbnail", "will this thumbnail get clicks", "which thumbnail is better", "improve or redo my thumbnail", "thumbnail ideas", "thumbnail prompt", or shares a thumbnail image or description, even if they don't say "ContentIntel".
---

# ContentIntel thumbnail

A thumbnail has one job: earn the click in a crowded, muted, mobile feed, at about 120px wide, scrolled past in under a second. Judge it as the feed renders it, not as art. This skill checks a thumbnail, compares versions, and writes the prompt that produces a better one, without inventing anything the user did not give you.

## The packaging triangle (hand-offs)
Title, thumbnail and script are one promise told three ways. The thumbnail makes the viewer ask a question, the title sharpens it, the script's first seconds answer it honestly.
- Thumbnail and title must form ONE promise with a curiosity gap, and the thumbnail text must ADD to the title, never repeat it. When a title is supplied, score the pair. To write or fix the title, use `contentintel-title`.
- If the thumbnail promises something the video does not deliver, CTR rises but retention collapses. If the user can share the script or hook, check that the first seconds pay off the thumbnail's promise; for that, use `contentintel-script`.
- Ads or paid creative: `contentintel-ads`. Broader audit across a channel: `contentintel-audit`. The hub is `contentintel`.

## Step 0: ground yourself (always first)
- Image attached: describe ONLY what is actually in it: subject, expression and size in frame, the literal text words, colours, background, layout, objects. Do not invent anything not visible.
- Only a text description: work strictly from it and say "based on your description".
- Neither: do not fabricate a thumbnail. Say you cannot see it, ask the user to attach the image or describe it, give general guidance only, and output no scores and no regeneration prompt.
Every score, fix and prompt below must refer to the thumbnail you grounded here. Reason: invented details are the fastest way to lose trust, and a prompt built on a made-up thumbnail edits something that does not exist.

Also collect (ask only if missing and it changes the advice): the video title, the niche, the platform, and any brand colours. Reply in the language of the user's content (Hindi stays Hindi, Hinglish stays Hinglish) and calibrate to their region, niche and platform.

## Workflow: check a thumbnail
1. Ground (Step 0). Write one or two lines: "What the feed actually sees".
2. Classify: name the layout archetype and colour scheme it uses, or "unclear" (see `references/layouts.md`, `references/color-schemes.md`). Say whether the choice fits the niche. If the user named a target layout or scheme, judge against it.
3. Niche routing (see the rule below).
4. Score the seven dimensions (rubric below). Open `references/design-principles.md` for the detail behind each check.
5. Give the single biggest fix, 2-4 concrete issues each with a copy-ready fix, and a regeneration prompt (see `references/prompt-writing.md`).
6. End with a short A/B test plan (see `references/ab-testing-and-benchmarks.md`).

Lead the verdict with the squint test. Keep the report focused: never make the same point in two places, and skip any section that would only restate another.

## Niche routing rule (important)
Niche playbooks in `references/niche-playbooks.md` are niche-specific. Apply one ONLY if this thumbnail clearly belongs to that niche (for example an Indian business case study, a finance interview, a stock-tips video, a device review, a workout). If it fits none (or you are unsure), ignore the playbooks, judge from the universal principles, the thumbnail's actual content and the brand, and use the "Universal fallback" section.
Never add a device just because it is common in the library. The yellow highlight box, the currency figure, the founder cut-out, the facecam corner and the curved arrow are niche devices: use them only when the niche or brand genuinely calls for them. Default to nothing; earn every element from the actual content. Reason: imported devices read as a template and cost trust, and playbook patterns come from specific samples, not from CTR data.
If the user picked a niche, use only that playbook. If they picked "none" or "universal", use none.

## Scoring rubric (0-100 each)
Score every dimension separately; never give one vague number. Weights below are the ones the app used to compute the overall (weighted average). Note: they come from a name-matching rule in the app, so the three lower weights may be incidental rather than a considered judgement; mention weights only if the user asks.

| Dimension | Weight | What good looks like |
|---|---|---|
| Focal clarity (squint test) | 1.5 | One instantly clear subject and idea at 120px in half a second |
| Composition and hierarchy | 1.0 | Figure-ground separation, placement, depth, at most 3 elements, gaze leads |
| Face and emotion | 1.0 | Large emotive face or focal point where the niche benefits; eye contact |
| Text legibility and placement | 1.5 | 3-4 big words, high contrast, clear of safe zones, adds to the title |
| Colour and feed pop | 1.5 | Saturated, tight, high-contrast palette that stands out in the feed |
| Curiosity gap (thumb + title) | 1.5 | One promise with an open loop; answer not given away; no mismatch |
| Pattern interrupt | 1.5 | Visibly different from competing thumbnails in the niche |

Overall = sum(weight x score) / sum(weights), rounded. Where a dimension does not apply (for example Face and emotion for a no-face product or travel thumbnail that wins without one), say "not applicable", leave it out of the average, and explain why.

Calibration (apply to every score): 90-100 elite, no real weakness on that dimension; 80-89 strong, one or two minor fixes; 70-79 good, clearly works, 2-3 real but fixable gaps; 55-69 mixed, notable problems; 40-54 weak, major rework; below 40 broken. Use the full range; do not cluster in the 50s-60s. Grade only what is on the page now: if a weak element has been fixed, the score must rise. When a dimension is well executed, give 80+ and do not withhold praise out of habit; reserve low scores for nameable problems, and the issue you list must justify the score. If you cannot see the competing thumbnails for Pattern interrupt, state your assumption and score conservatively.

## The readability rule: check at 120px
Everything must read when the thumbnail is about 120px wide (as small as 120x68 in mobile and end-screen placements). Test text, face and the single focal point at that size. If you can only judge from a description, say the check is estimated. Practical test: text under about 3-4 words, thick strokes, outline or shadow, nothing important in the bottom-right (timestamp), right edge or lower third.

## Report template
```
VERDICT  [green/yellow/red]  Overall NN/100
Squint test: one sentence, first.

WHAT THE FEED SEES
2 lines grounded in the image (or "based on your description").
Layout: <archetype or unclear>. Colour scheme: <scheme or unclear>. Niche playbook: <name or none>.

SCORES
Focal clarity NN - one clause quoting the exact words/elements
Composition and hierarchy NN - ...
Face and emotion NN - ...
Text legibility and placement NN - ...
Colour and feed pop NN - ...
Curiosity gap (thumb + title) NN - ... (or "no title given")
Pattern interrupt NN - ...

BIGGEST FIX
The one change that would raise the score most.

ISSUES (2-4)
1. <problem, quoting what is there> -> Fix: <copy-ready>

REGENERATION PROMPT
<Type 1 KEEP / CHANGE ONLY if the user will attach the original thumbnail; Type 2 standalone if there is no original; Type 3 built around a supplied asset (below)>
Why this helps: <one line>. Expected score impact: <one line, honest>.

A/B TEST PLAN
2-3 one-variable variants with a one-line hypothesis each.

BOTTOM LINE
One sentence: the single highest-impact change.
```
For A/B or A/B/C add, after the verdict: WINNER (A/B/C/tie), the one specific reason, and a short side-by-side table of the seven scores. Keep every line tight; shorter is better. Quote the user's exact text words; pair each criticism with a copy-ready fix.

## Workflow: create or redesign
- Existing thumbnail to improve: use the check workflow, then write the regeneration prompt. Edit, do not redesign: preserve the real people, expression, exact text, typography and palette, and change only what was asked (see the grounding contract in `references/prompt-writing.md`).
- Only a title or idea: write 5 genuinely different concept directions with ready prompts (Type 3 in `references/prompt-writing.md`). Offer 5 on-image text options if asked.
- Brand colours and "add or emphasise" requests (add a face, bigger number, curved arrow, brand logo, more contrast, less text, yellow highlight box, shocked expression) MUST visibly shape the prompt when given. If none are given, change nothing about the palette. Only add an emphasis item the user asked for.

## Type 3: building around an asset the user supplies
When the user has a photo or screenshot that is NOT a thumbnail (a meter reading, a product, a screen capture, a chart), neither Type 1 nor Type 2 fits. Say "use the attached image of <what it is> exactly as photographed; do not redraw it, restyle it or change any number or text in it", then describe the new parts as in a standalone prompt: the exact on-image words, the background, the composition (where the asset sits and how large), colour scheme and lighting. Tell the user to attach the asset in the generator. Keep the asset's real content intact: an image that shows a number must still show the true number.

## Generation-prompt rules (ChatGPT, Gemini, Claude)
Read `references/prompt-writing.md` before writing any prompt. The essentials and the reasons:
- Render ONLY the specified words, exact spelling, in quotes, no gibberish lettering, no extra captions, logos or watermarks. Text garbling is the most common failure of image generators.
- Standalone prompts describe the FINISHED result (subject, exact text, background and scheme, composition and lighting, quality line). They never say KEEP, preserve or "same as the original", because a generator that cannot see the original ignores that. Edit prompts for an attached original DO use KEEP / CHANGE ONLY.
- Faces need real-photography language and none of the AI-trigger words (hyperrealistic, 8K, flawless).
- Name the palette in 60-30-10 roles with real hex values and at most 4 colours; name the typeface style; max 2 typefaces.
- ChatGPT and Gemini generate the image (attach the original or photo in the same chat). Claude only writes the prompt; do not claim to have made an image.
- End with the legibility line: "one dominant focal point that reads at 120px".

## Rules that matter and why
- Never invent proof, numbers, logos, people, view counts or brands that are not in the thumbnail. Hallucinated elements make the edit prompt produce a different, worse thumbnail.
- Colour priority: user's brand colours, then the thumbnail's own palette, then a minimal fix only if broken. Never default to yellow and never darken a clean, light design.
- Face advice depends on the niche; do not force a face onto product, travel or education thumbnails that work without one.
- When no image exists yet (a concept only), do not invent scores. Give the concept as design requirements checked against the seven checks, and offer to score the finished image once the user has it.
- Check that what the image shows matches what the words claim: a number on a meter, screen or receipt must agree with the title (units, currency, plausible value; an electricity meter shows kWh, not rupees). A mismatch is a credibility risk even if the claim is true.
- Check factual claims shown on the thumbnail (a number, a record, "#1") before endorsing them. If you cannot verify, flag it as a credibility risk rather than asserting it. Raise compliance only if the topic needs it (finance advice, health claims, gambling, undisclosed promotion).
- Statistics in the references carry confidence tags. Percentages such as "face lifts CTR 30-40%" are practitioner claims with no cited study: say "commonly claimed" if you mention them.

## When to read which reference file
- `references/design-principles.md`: when scoring, to apply checks A-G, the CTR formula, typography, composition and feed sizes. Open it on every full check.
- `references/layouts.md`: when classifying a layout or choosing a composition (18 archetypes).
- `references/color-schemes.md`: when classifying or choosing colours, or when the user wants a palette (12 schemes, hex presets, 60-30-10).
- `references/niche-playbooks.md`: only after the niche-routing rule says a niche clearly applies, or for the universal fallback. Read just the matching section.
- `references/prompt-writing.md`: whenever you write a regeneration prompt, standalone prompt, five concepts, on-image text options, or advise on ChatGPT/Gemini/Claude.
- `references/ab-testing-and-benchmarks.md`: for A/B or A/B/C comparisons, test plans and CTR benchmarks.

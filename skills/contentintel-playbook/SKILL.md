---
name: contentintel-playbook
description: "The thumbnail playbook of proven patterns: 18 layout archetypes, 12 colour schemes, core design principles, 14 niche playbooks (business/finance, interviews, tech, fitness, food, lifestyle, education, gaming, travel, comedy and more), regeneration prompts and A/B test ideas. Use this whenever the user asks \"what makes a thumbnail get clicked\", \"what layout should my thumbnail use\", \"thumbnail ideas for my niche\", \"give me a thumbnail concept\", \"what colours work for thumbnails\", or wants proven patterns before designing, even if they don't say 'ContentIntel' or 'playbook'."
---

# ContentIntel Thumbnail Playbook

A browsable and applicable library of what top-performing thumbnails repeat: the layouts, colour schemes, text frames and devices, plus copy-ready regeneration prompts and A/B tests. Use it to choose a design direction BEFORE making a thumbnail. To score an existing thumbnail, hand off to `contentintel-thumbnail`.

The patterns are practitioner patterns reverse-engineered from top performers (the corpus records n=89 for the Indian business/startup set and smaller or unstated samples elsewhere). They are not controlled CTR tests and are not ranked by measured performance. Say so when the user treats a pattern as a guarantee.

## Workflow

1. **Find out the situation.** If the user can answer, ask only what you need: topic or video idea, niche, platform and format (YouTube 16:9, Shorts/Reels cover 9:16, feed 4:5), who is in it (a real person, a product, a place), language and market, brand colours if any, and the title if there is one. If the user just wants to browse, skip to step 4. If it cannot be asked this turn (one-shot request), do not stall: state your assumptions in one line (format YouTube 16:9, India and rupees, unknown niche read from the topic), then cover the likely cases briefly, for example one concept for the most likely reading plus a one-line variant for the second most likely.
2. **Decide which mode.**
   - **Browse**: explain the principles, layouts, colour schemes or a niche playbook the user asked about.
   - **Apply**: turn their topic into a concrete concept brief (step 3).
3. **Apply: build a concept brief.**
   1. Name the niche. Open `references/niche-playbooks.md` (its playbooks are written for the Indian business-finance style; the note at the top of that file says to swap currency, references and devices for the user's market) and apply a playbook ONLY if the content clearly belongs to that niche. Personal finance in a solo or explainer format (one person to camera, no guest) has no dedicated playbook: use the universal fallback plus the stakes and number devices that fit (a real figure, a before/after, a myth-bust frame) and not the interview playbook, which assumes a host plus a guest. If it fits none, use the universal fallback at the end of that file and the principles file. Importing a niche's devices into the wrong niche (currency figure, founder cut-out, yellow highlight box, facecam corner) reads as a template and costs trust.
   2. Pick one layout from `references/layouts.md` whose hero matches the strongest visual in the idea.
   3. Pick the colour scheme with the sourcing rule in `references/colour-schemes.md`: brand colours first, then the existing palette, then a scheme that fits the niche. Do not default to yellow: yellow is a strong accent when it contrasts with the background, not a default (the principles file says yellow and white are the highest-visibility text colours, and the colour file says not to default to it; this skill treats that as a hypothesis, so check the niche's own thumbnails and the user's analytics).
   4. Write the text: 2-4 big words (the playbooks give proven frames per niche), readable at 120 px, adding to the title rather than repeating it. Keep key text clear of the bottom-right (video timestamp) and the right edge and lower third (Shorts/Reels UI).
   5. Check the concept against `references/design-principles.md` (one focal point, at most 3 competing elements, face and emotion where the niche benefits).
   6. Write one generation-ready prompt using `references/regen-and-ab.md`, and a 2-3 variant one-variable A/B plan.
4. **Close the loop.** Offer to score the finished design with `contentintel-thumbnail`, to pair it with a title via `contentintel-title`, or to see how rivals in the niche package theirs via `contentintel-competitor`.

## Output format (apply mode)

```
THUMBNAIL CONCEPT BRIEF
Niche / playbook applied: ... (or "universal principles, no niche playbook fits")
Layout: <name> - why it fits
Colour scheme: <name or brand colours> - why
Subject and expression: ...
Text (exact words, max 4): "..."  | Placement: ...
Devices used and why (arrow, highlight box, number, badge): each earns its place, or "none"
Avoid: 2-3 niche-specific mistakes from the playbook
Prompt for an image generator: <one complete standalone visual specification>
A/B plan: Variant A vs B - one variable - hypothesis
Confidence: which parts come from a high-sample playbook and which are conventions
```

For browse mode answer in short sections with the relevant list and one example per item.

## Rules and why

- **Niche playbooks are conditional.** They are distilled from specific niches; borrowing their devices elsewhere hurts. Default to nothing and earn every element from the real content.
- **Describe real things only.** Never invent a company, logo, person, number, badge or growth graph that is not in the user's content. If a number is in the design it must be the user's real claim.
- **Edit vs standalone prompts differ.** When the user attaches their thumbnail, write an edit prompt (KEEP / CHANGE ONLY). When the prompt goes to a text-to-image tool without the image, write a complete standalone description of the finished result. Both are in `references/regen-and-ab.md`.
- **Faces and text.** If a person is in the image, use real-photography wording and avoid words that trigger a plastic "AI face"; render only the exact text specified. Details in `references/design-principles.md`.
- **A/B tests change one variable** so the winner is attributable. The research gives no sample size or test duration, so give none. General practice (not from the research): change one variable at a time and judge only on a stable gap held over a full audience cycle, not a day-one lead. Say "check whether the platform offers native thumbnail testing" and label that unverified.
- **Label confidence.** The stock-market playbook is n=4 from one creator: hypothesis only. CTR lift figures in the principles are corpus claims without primary sources: practitioner/unverified.
- **Language and region.** Write text overlays and prompts in the content's own language and script; use the audience's own references and currency. The sample figures in the playbooks are Indian (₹, Crore, Lakh); swap them for the user's market.
- **Honesty about outcomes.** A thumbnail pattern raises the odds of a click; it does not guarantee one. Never promise a CTR.

## Which reference to read when
- `references/niche-playbooks.md`: when the idea belongs to a niche (business, stock tips, interviews, geo series, tech, fitness, food, lifestyle, education, gaming, travel, comedy) or to choose the universal fallback.
- `references/layouts.md`: when choosing the structure of the frame; has all 18 archetypes with a one-line sketch each.
- `references/colour-schemes.md`: when choosing or defending a palette, and for the brand-colour priority rule.
- `references/design-principles.md`: for the core principles, the ranked high-CTR formula, and the aesthetic bar (realistic faces, typography, 60-30-10 colour).
- `references/regen-and-ab.md`: when writing the generator prompt, an edit prompt, or an A/B plan.

## Sibling skills
`contentintel-thumbnail` scores an actual thumbnail. `contentintel-title` writes the matching title. `contentintel-competitor` studies rivals. `contentintel-platform-iq` has platform safe zones and rules. `contentintel` is the hub.

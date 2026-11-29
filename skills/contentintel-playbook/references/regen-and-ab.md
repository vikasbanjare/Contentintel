# Regeneration prompts and A/B tests

Contents: 1. Regeneration rules (edit, do not redesign) · 2. Example prompts · 3. Standalone image-generator prompt structure · 4. A/B test plan and example tests

## 1. Regeneration rules (verbatim from the app research)

The regeneration prompt is an EDIT of the user's ACTUAL thumbnail, never a new design — and this OVERRIDES the design library and niche playbooks. Write it as "KEEP: … / CHANGE ONLY: …" + a one-line reason.
- KEEP by default: the same person(s), identity and count; the same EXPRESSION (unless the user asked to change it); the EXACT text word-for-word; the same FONT/typography; the same colour palette and aesthetic (clean/minimal/light STAYS that way); the same layout, background and crop.
- CHANGE ONLY what the user explicitly requested; if nothing was requested, the single highest-impact fix, applied as conservatively as possible.
- NEVER invent or add a company/brand name, logo, product, or any person/face not in the original. NEVER add numbers, badges, arrows, grids or growth-graphs. NEVER darken or over-saturate a clean image. NEVER alter the wording, typography or expression.
- COLOUR: if BRAND COLOURS are given, use them; otherwise keep the original's existing palette. Do not introduce dark/saturated "business" colours or a yellow highlight by default.
- Make it copy-paste ready for an image generator, but describe ONLY the real, observed elements (plus the requested change).


## 2. Example regeneration prompts (copy, tweak the specifics)
These illustrate the "improve THIS thumbnail" style for an edit workflow where the user attaches their thumbnail. They also work as structure for a standalone prompt when the user has no thumbnail yet: drop the "Improve THIS thumbnail" and "keep" wording and describe the finished result in the same order (subject, position, text, background, devices), using the section 3 structure. Hypothetical examples with the sample figures from the app, not real client data. Change every specific to the user's own real subject, text and numbers.

### Business case-study
Improve THIS thumbnail: keep the founder photo, cut them out cleanly on the right third with rim light, smiling at camera. Background: the company's real storefront on a bright sky-blue sky with a faint upward green growth line. Bottom-left, two lines: '₹900 Crore' in big serif-italic white + 'Cloud Kitchen Factory' in bold sans. Draw a hand-drawn curved white arrow from the number to the founder. Add a small black '100K+ VIEWS' pill top-right. Keep the real brand logo as a tilted badge near the subject.

### Personal-finance interview
Improve THIS thumbnail: expert guest cut out on the left, host on the right, podcast mics in front, dark navy background with a faint market chart. Centre-top: 'You Only Need This' in white, then '1 FUND!' in a yellow highlight pill (black text), then 'To Retire Early'. Add a small 'HOW?' reaction box beside the host and a curved arrow. Keep both real faces and the real claim.

### On-brand (your colours)
Improve THIS thumbnail using my brand colours #0A2540 (background) and #FFE14D (highlight). Keep the subject and topic. Put the key number in a #FFE14D rounded box with black text; use #0A2540 for the backdrop with a subtle grid; white body text with a soft shadow; add my logo bottom-right. Maintain strong contrast and a single clear focal point.

## 3. Standalone prompt structure (for a text-to-image generator with no attached image)
Use this when the prompt will be pasted into an image generator WITHOUT the original image. Describe the FINISHED result, not an edit instruction.
"[Subject: who, position in frame, expression, rough appearance]. [Text overlay: exact words in quotes, font weight/size, colour, background area]. [Background: specific colour, scene or pattern]. [Composition: rule of thirds, lighting]. Photo quality: ultra-sharp, vibrant saturated colours, cinematic professional lighting, 1280x720 YouTube thumbnail."
- Faces: "large in frame, direct eye contact, clear exaggerated [emotion], sharp facial details, well-lit with separation from background".
- Text legibility: "ultra-bold [colour] text '[exact words]', [size], high contrast against [background], readable at 120px". Render ONLY the specified words, spelled exactly, with no extra captions or watermarks.
- Do not use edit words ("KEEP:", "CHANGE ONLY:", "preserve", "same as the original") in a standalone prompt: text-to-image tools ignore them. The KEEP/CHANGE-ONLY form is for the edit-an-attached-image workflow in section 1.
- For realistic faces, typography and colour discipline wording, use the aesthetic bar in `design-principles.md`.

## 4. A/B test plan (verbatim rule)
Always end a single-thumbnail review with an "A/B TEST PLAN": 2–3 concrete, ONE-VARIABLE-AT-A-TIME variants, each with a one-line hypothesis. Isolate ONE variable per variant (e.g. face vs no-face, expression A vs B, text-left vs text-right, one headline wording vs another, accent-colour A vs B). Keep every other element identical so the winner is attributable. Base the variants on the user's ACTUAL thumbnail — never introduce niche devices, brands, people or colours that aren't already there.

### Example one-variable tests

A. Face vs no-face: same text, one with a large reacting face, one product-only. Hypothesis: a face lifts CTR for personality-led niches.
B. Hook frame: "₹500 Cr" big-number vs "India's Delivery King" authority vs "Why did it fail?" question. Hypothesis: number wins for credibility, question wins for curiosity.
C. Expression: calm-confident vs shocked/wide-eyed. Hypothesis: shock wins for scam/outrage topics, calm wins for premium/business.
D. Highlight: key word in a yellow box vs plain bold. Hypothesis: the yellow box raises legibility and click pull at small sizes.
E. Colour: your brand palette vs high-contrast complementary (teal/orange). Hypothesis: contrast pops more in a busy feed.

Sample-size note: a thumbnail A/B test needs enough impressions to separate the variants. The corpus does not specify a threshold. Use the platform's own test-and-compare tool where one exists and say that small channels may not reach a reliable result.
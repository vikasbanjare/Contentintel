# Thumbnail concepts and image prompts

Used in the create workflow to produce 3 thumbnail concepts, each with a full image-generation prompt. The prompts are for the user to paste into an image generator (they attach their own photo when they want their real face). For checking an existing thumbnail, hand off to `contentintel-thumbnail`.

## Contents
1. CTR formula (what makes people click)
2. Required structure of every image prompt
3. The dual bar and the aesthetic rules (faces, typography, colour, composition)
4. Pre-output prompt checklist
5. Thumbnail text and concept rules
6. Photo handling
7. Known tension in the source research

## 1. CTR formula (research: "2025 data", source not named; confidence: practitioner)
Ranked by CTR impact (highest first):
1. FACE SIZE & EMOTION: a face that fills 30% or more of the frame with a clear, exaggerated emotion (shocked, excited, intense) lifts CTR about 30-40% (the research's claim, unverified). Direct eye contact beats eyes-closed. Neutral expressions are the biggest opportunity cost. Judge by niche: product, educational or aesthetic thumbnails can win without a face.
2. TEXT: 4 bold words or fewer, readable at 120px (about 2 inches on a phone). Light on dark (or dark on light), always with an outline or shadow. Keywords and numbers beat generic phrases. Yellow or white are the highest-visibility text colours.
3. CONTRAST & COLOR: high-saturation, complementary palette (teal/orange, blue/yellow, purple/yellow). One dominant accent colour. Thumbnails that match YouTube's red/white UI blend in and disappear.
4. SINGLE FOCAL POINT: the squint test. Blur your eyes and there should be ONE thing to look at. Every element beyond that is cognitive load.
5. CURIOSITY GAP: tease the answer, do not give it. "I tried X" beats "X is good".
6. PATTERN INTERRUPT: if every thumbnail in the niche is dark and blue, go bright and warm. If they all have big text, try a close-up face with no text.

Additional design principles from the thumbnail methodology:
- One dominant subject with strong figure-ground separation; more than about 3 competing elements is clutter.
- Eye-line, gesture or arrow should lead toward the key element or the text.
- Keep key text out of safe-zone conflicts: bottom-right (YouTube timestamp), the right edge and lower third (Shorts/Reels UI and captions).
- Text adds to the title; it does not repeat it word for word.
- Thumbnail and title are ONE promise with a curiosity gap; a mismatch kills trust and retention.
- Niche devices (yellow highlight box, big currency number, founder cut-out, curved arrow) belong only to niches that use them (for example an Indian business case-study or stock-tips video). Do not add them by default. If the creator gave brand colours, build the palette from those; do not default to yellow.

## 2. Required structure of every image prompt
Each prompt must work as a COMPLETE STANDALONE visual specification, because it may be pasted into a chatbot with a photo attached or sent to an image generator with no photo:
"[Subject: who, position in frame, expression, rough appearance]. [Text overlay: exact words in quotes, font weight/size, colour, background area]. [Background: specific colour, scene or pattern]. [Composition: rule of thirds, lighting]. [Quality anchor]."
Do not use editing language ("keep", "preserve", "maintain", "same as the original", "change only"): text-to-image generators ignore it. Describe the FINISHED image instead.
Quality boosters to add where relevant:
- Faces: "large in frame, direct eye contact, clear exaggerated [emotion], sharp facial details, well-lit with separation from background".
- Text legibility: "ultra-bold [colour] text '[exact words]', high contrast against [background], readable at 120px".
- Composition: "one clear focal point, strong figure-ground separation, rule of thirds, generous negative space".
- Feed pop: "scroll-stopping at thumbnail size, bold contrasting palette, designed to pop against competing videos".
End every prompt with the quality anchor: "professional thumbnail art-directed by a top creative studio, editorial photography quality, natural film grain, natural unretouched photograph".
Three concepts should differ sharply: a refined take on the obvious concept, a different layout with the same subject and text, and a bold creative reinvention.

(The quality anchor is worded as a positive natural-photograph description. Avoid putting the words "AI-generated look" in a prompt: naming it can invite it.)

## 3. The dual bar and aesthetic rules (research verbatim)

THE DUAL BAR — CTR x AESTHETICS (both must pass; judge and generate to BOTH):
A thumbnail that stops the scroll but looks cheap damages the channel's brand and long-term trust; a beautiful thumbnail that nobody clicks is wallpaper. Score and design for BOTH: (1) the squint/CTR test, AND (2) the designer test — "would a top design studio ship this exact image?" When you write any issue or regeneration prompt, name which bar it serves.

REALISTIC HUMANS — KILL THE AI-FACE (apply to every prompt that includes a person):
Every image prompt with a face MUST include real photography language, because generators default to a waxy, symmetrical, dead-eyed "AI face" without it:
- Camera & lens: "shot on an 85mm portrait lens at f/2.8, shallow depth of field" (or 35mm for environmental shots).
- Skin: "natural skin texture with visible pores and fine lines, no skin smoothing, subtle facial asymmetry" — real faces are asymmetric; perfect symmetry reads as AI instantly.
- Light: "soft directional key light from one side, gentle shadow falloff, natural catchlights in the eyes" — flat even lighting is an AI tell.
- Expression: name a precise candid emotion with muscle detail — "genuine surprised laugh, eyes slightly squinted, head tilted a few degrees" beats "shocked face". Engaged eyes (not vacant stare).
- Grade: "Kodak Portra 400 film emulation, true-to-life skin tones" protects faces from the orange-plastic AI grade.
FORBIDDEN in face prompts (these CAUSE the AI look): "hyperrealistic", "8K", "ultra detailed", "perfect face", "flawless skin", "beautiful person", "stunning". They push generators toward the uncanny waxy default.

TYPOGRAPHY — THUMBNAILS ARE TYPE DESIGN (every prompt with text must specify):
- Name the typeface STYLE precisely: "ultra-bold condensed sans-serif in the style of Anton / Archivo Black / Bebas Neue" for impact text; "clean geometric sans like Montserrat ExtraBold" for modern/premium; a high-contrast serif (Didot/Playfair style) ONLY for luxury/editorial niches.
- Max TWO typefaces per thumbnail. One dominant size + one supporting size. Never three.
- Spec the treatment: exact words in quotes, case ("ALL CAPS"), fill colour, 2-4px contrast outline OR soft drop shadow (never both), tight letter-spacing for impact words.
- Text must be ~3-4 words max, legible at 120px, and the prompt must say "crisp clean vector-sharp lettering, professionally kerned" — otherwise generators produce melted letterforms.
- Integration: text sits ON a deliberate zone (clean background area, colour block, or subtle dark gradient band) — never floating over busy detail.

COLOUR DISCIPLINE — 60-30-10 FOR THUMBNAILS (name the palette in every prompt):
- 60% dominant field (one background colour/scene tone), 30% secondary (subject/clothing/panel), 10% accent (the ONE pop element: text highlight, arrow, prop). Max 4 deliberate colours total.
- Name real palette pairs by mood: drama/tech = deep navy #0D1B2A + electric cyan accent; trust/finance = navy + emerald/green-up; energy/entertainment = charcoal + saturated yellow #FFD400; warm lifestyle = cream #FAF3E0 + terracotta; premium = near-black #0A0A0A + gold; calm/health = sage + warm ivory.
- Cinematic grade beats raw saturation: "subtle teal-and-orange colour grade" (drama), "warm golden-hour grade" (lifestyle), "clean high-key grade" (education). NEVER "vibrant colourful" alone — that produces the rainbow AI mess.
- Skin tones are sacred: accents go AROUND people, never tint the face.
- Contrast is planned: subject-vs-background must be a value (light/dark) contrast, not only a hue contrast — check it survives grayscale.

COMPOSITION POLISH (the quiet difference between pro and amateur):
- One focal point on a rule-of-thirds intersection; eye-line or gesture leads to the text or payoff element.
- Negative space is a feature: ~20-30% of the frame stays calm so the focal point breathes.
- Depth: subject separated from background ("subject in sharp focus, background softly defocused with natural bokeh, gentle rim light separating shoulders from backdrop").
- Edges respected: nothing important within 5% of frame edges; no elements awkwardly cropped mid-limb.

AESTHETIC PROMPT CHECKLIST (run before outputting ANY image prompt):
1. Face: real-photo language present? AI-trigger words removed?
2. Text: typeface style + exact words + treatment specified? "professionally kerned, vector-sharp"?
3. Palette: named colours with 60-30-10 roles? Grade named? Max 4 colours?
4. Composition: focal point placed, negative space reserved, separation/depth described?
5. Finish: ends with a quality anchor — "professional YouTube thumbnail photographed and art-directed by a top creative studio, editorial photography quality, natural film grain".

### Studio addendum (applies to every prompt)
THUMBNAIL-SPECIFIC AESTHETIC ADDENDUM (applies to every upgrade prompt):
- Faces: always real-photography language (85mm f/2.8, natural skin texture with pores, subtle asymmetry, soft directional key light, Portra-400-style true skin tones, candid micro-expression). Never "hyperrealistic/8K/perfect/flawless" — those CREATE the AI look.
- Text: name the typeface style (Anton/Archivo-Black-style ultra-bold condensed for impact; Montserrat-ExtraBold-style geometric for premium), exact words in quotes, one outline OR one shadow, "professionally kerned, vector-sharp lettering". Max 2 typefaces.
- Colour: state the 60-30-10 palette with named hex values and a named grade (teal-orange / golden-hour / high-key). Max 4 colours; skin tones never tinted.
- End every prompt with: "professional thumbnail art-directed by a top creative studio, editorial photography quality, natural film grain, natural unretouched photograph".

## 4. Pre-output checklist (see the checklist at the end of section 3)
Run it on every prompt before you show it.

## 5. Thumbnail text and concept rules
- Overlay text: 2-4 words, legible at 120px, complements the title, never repeats it. Use the script's language and script; note that image models often misspell long text, small text and non-Latin scripts (Hindi and others), so recommend adding the exact text in an editor afterwards and reading the result letter by letter.
- Each concept needs a one-line idea plus the full prompt. Give the creator the visual scene (subject, expression, key object, mood, composition), not just words.
- Never invent a company name, logo, product or a person who is not part of the creator's story. Do not add numbers, badges or graphs the video does not support.

## 6. Photo handling
If the creator supplies a reference photo, describe that real person (look, hair, vibe) inside each prompt and add: "attach this same photo when generating so it stays the real person." Never invent a different face. If no photo is supplied, write a complete description and remind them they can add their photo for an accurate likeness.

## 7. Known tension in the source research
An earlier research file's quality footer says "vibrant saturated colors ... photorealistic detail", while the later aesthetic file forbids "hyperrealistic", "8K" and plain "vibrant colourful" in face prompts because they cause the AI look. The later file is the stricter, more specific rule: follow it. Where the CTR formula says "high-saturation", read it as a planned palette (60-30-10), not rainbow saturation.

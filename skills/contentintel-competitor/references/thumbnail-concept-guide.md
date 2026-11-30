# Thumbnail concept guide (principles, CTR formula, aesthetic bar)

Use for the "Thumbnail Concept" block that must beat a rival's style. Full layout and niche libraries live in `contentintel-playbook`.

Contents: 1. Core design principles · 2. High-CTR formula (ranked) · 3. Dual bar: CTR x aesthetics

Confidence: these are practitioner rules reverse-engineered from top performers plus ContentIntel research. Numeric lifts ("~30-40%") are quoted from the corpus without a primary source: label them practitioner/unverified when you repeat them.

## 1. Core design principles

Refined from analysis of top-performing thumbnails (n=89: Indian business/startup case-studies).
- One focal point that survives the squint test at ~120px; everything else is support.
- Strong figure-ground separation (rim light, blur, cut-out outline) so the subject pops off the background.
- ≤3 competing elements; negative space is a feature, not wasted room.
- Lead with the strongest CONCRETE specific and make it the LARGEST element. What counts as concrete depends on the niche: a money figure for business/finance, a price or a spec for tech, a timeframe or a weight for fitness, a dish name or a cost for food, a rank or a score for gaming, a destination or a trip cost for travel, the misconception being corrected for education, the decision or its cost for lifestyle, the reaction itself for comedy. Never substitute a money number into a niche where money is not the story.
- Two-line text formula: an elegant serif-italic number/hook line + a bold-sans descriptor line. 3–5 words per block.
- Authority/dominance power words where they fit (King, Empire, Kingdom, Masterplan).
- A hand-drawn curved arrow from the number toward the subject/hero object both directs the eye and opens a curiosity gap ("who/what is this?").
- Composite the REAL subject (the actual person in the story) with the REAL asset the story is about, for instant credibility and recognition: a founder with their store or product, a reviewer with the actual device, a cook with the finished dish, a traveller with the real place, a player with the real in-game moment, a coach with the real body change. Use a supporting motif only when it is true to the topic (an upward graph for growth, a timer for speed, a map for place) - never as decoration.
- Text ≤3–4 big words on busy areas, high contrast with an outline/shadow, kept out of the bottom-right (timestamp) and right edge (Shorts UI); one accent-colour word for emphasis.
- Faces: large, well-lit, eye contact. Match the expression to tone — confident/aspirational for business; shock/intense for drama, rivalry or news.
- Palette should contrast with the platform UI and neighbouring thumbnails, or be deliberately brand-matched. Thumb + title form ONE promise with a curiosity gap; never repeat the title verbatim.
- Optional social-proof pill ("100K+ VIEWS") top-right, or a status badge ("SOLD") for news hooks.


## 2. High-CTR formula (2025 data per the corpus)

THUMBNAIL HIGH-CTR FORMULA (2025 data — use when evaluating or generating thumbnail prompts):
Ranked by CTR impact (highest first):
1. FACE SIZE & EMOTION: a face that fills ≥30% of the frame with a clear, exaggerated emotion (shocked, excited, intense) lifts CTR ~30-40%. Direct eye contact outperforms eyes-closed. Neutral expressions are the single biggest opportunity cost.
2. TEXT: ≤4 bold words, readable at 120px (that's 2" on a phone). Light text on dark (or dark on light), always with an outline or shadow. Keywords/numbers beat generic phrases. Yellow or white are the highest-visibility colors in thumbnails.
3. CONTRAST & COLOR: high-saturation, complementary palette (teal/orange, blue/yellow, purple/yellow). One dominant accent color. Thumbnails that match the YouTube UI red/white blend in and disappear.
4. SINGLE FOCAL POINT: the "squint test" — blur your eyes and there should be ONE thing you look at. Every element beyond that is cognitive load.
5. CURIOSITY GAP: the thumbnail should tease the answer, not give it. "I tried X" > "X is good". The viewer needs a reason to click to find out.
6. PATTERN INTERRUPT: if every thumbnail in the niche is dark/blue, go bright/warm. If they all have big text, try a close-up face with no text. Visible difference = click.


## 3. Dual bar: CTR x aesthetics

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


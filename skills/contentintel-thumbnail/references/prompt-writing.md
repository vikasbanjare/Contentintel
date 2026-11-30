# Writing thumbnail regeneration and image-generation prompts

## Contents
- Which prompt type to write
- Type 1: edit prompt (KEEP / CHANGE ONLY) for an attached original
- Type 2: standalone visual specification (no original attached)
- Type 3: five concept directions (from a title or idea)
- Rules for ChatGPT, Gemini and Claude
- Text rule (render only the specified words)
- Realistic humans (kill the AI face)
- Design directive blocks (colour, layout, expression, elements)
- Thumbnail text suggestions
- Aesthetic checklist before you output any prompt
- Anti-generic words and craft vocabulary
- Style vocabularies (for non-photographic thumbnails)

## Which prompt type to write
| Situation | Type |
|---|---|
| User will attach their existing thumbnail in ChatGPT or Gemini and wants it improved | 1. Edit prompt |
| No original image to attach, or the prompt will go straight to an image generator | 2. Standalone spec |
| User has only a title or idea and wants options | 3. Five concepts |

The two modes have OPPOSITE phrasing rules. "KEEP:" and "CHANGE ONLY:" work when the generator can see the original; they do nothing in a text-to-image generator that cannot. Do not mix them: a standalone prompt must describe the finished result and never say "keep", "preserve", "maintain" or "same as the original".

## Type 1: edit prompt (strict grounding contract)
The regeneration prompt is an EDIT of the user's ACTUAL thumbnail, never a new design. It overrides the design library and every niche playbook. Format: a "KEEP:" list, a "CHANGE ONLY:" list, then one line "why this helps". Open with: "Edit the attached YouTube thumbnail into an improved 16:9 version." In strict mode add: keep the same person(s), the exact text, fonts and overall palette, change only what is described. In bold-redesign mode (user asked for it) say "a bolder redesign is fine, but keep the same person(s), topic and exact text."

KEEP by default (carry over exactly):
- the same person(s): same identity, same number of people. Never add or remove a face.
- the same facial EXPRESSION unless the user explicitly asked to change it.
- the EXACT text, word for word. Never rewrite, translate, shorten or restyle it. Same font / typography.
- the same colour palette and aesthetic. A clean, minimal, light image STAYS clean, minimal and light.
- the same background, layout, composition and crop.

CHANGE ONLY what the user explicitly listed. If they listed nothing, change the SINGLE highest-impact fix, as conservatively as possible.

NEVER (these are hallucinations):
- invent or add a company or brand NAME, logo, product, or any person/face not in the original;
- add numbers, currency figures, badges, arrows, grids or growth graphs;
- darken, over-saturate, or add "drama/energy" to a clean or minimal image;
- change the wording, typography or expression.

Colour: if BRAND COLOURS were given, use them; otherwise keep the original palette. Do not introduce dark/saturated "business" colours or a yellow highlight by default. Brand colour roles when given: first = primary/background, second = accent/text, third = secondary accent, fourth = highlight.

If you could not see the thumbnail (no image and no description), output NO edit prompt. Ask for the image or a description.

Make it copy-paste ready, describing ONLY the real, observed elements plus the requested change, and end with a one-line expected score impact.

## Type 2: standalone visual specification
Each prompt must work as a COMPLETE standalone specification, because it may be pasted into ChatGPT or Gemini with a photo attached, or sent to an image generator with no image at all.

Required order:
"[Subject: who or the hero object, position in frame, exact expression/emotion, clothing]. [Text on thumbnail: the exact words in quotes, font weight, size, colour, background area]. [Background: specific colour, scene or pattern, and the chosen colour scheme]. [Composition: layout, rule of thirds, lighting]. Photo quality: ultra-sharp, vibrant saturated colours, high contrast, cinematic professional lighting, commercial photography quality, one dominant focal point that reads at 120px. Render ONLY the specified words, spelled exactly, with no gibberish lettering, no extra captions or watermarks."

Quality boosters to add where relevant:
- Faces: "large in frame, direct eye contact, clear exaggerated [emotion], sharp facial details, well-lit with separation from the background" (plus the realistic-human rules below).
- Text legibility: "ultra-bold [colour] text '[exact words]', [size descriptor], high contrast against [background], readable at 120px".
- Composition: "one clear focal point, strong figure-ground separation, rule of thirds, generous negative space".
- CTR: "scroll-stopping at thumbnail size, bold contrasting palette, designed to pop against competing videos".

If the user wants three levels, differentiate by scope: Tier 1 a refined version of the same concept; Tier 2 a new layout with the same subject and text; Tier 3 a bold creative reinvention.

## Type 3: five concept directions
When the user has only a title or an idea, give EXACTLY 5 concepts. They must be genuinely different creative DIRECTIONS (a different video could not share the same thumbnail), not one idea at five intensities. Choose the five that best fit the topic from: reaction close-up (huge emotive face), object/result hero shot, before-after split, big-number/stat, contrast or "X vs Y", caught-in-the-moment candid, bold minimalist.
- Label each: the direction name plus a punchy 2-4 word overlay hook, for example: Reaction close-up, "I WAS WRONG". You may propose a stronger hook than the user's raw words, same topic.
- Each prompt is 2-4 sentences, subject first, following Type 2's order. Do not bake long text into the scene; the overlay words are named separately.
- Ground the concepts in what is actually in the title or idea (numbers, a question mark, a before/after, a named object). If a reference photo is supplied, describe THAT person in every prompt and never invent a different face; if none, write standalone prompts and say a photo can be attached for an accurate likeness.
- This is creative generation, not fact-checking: treat the idea as the creator's premise and deliver the five concepts. Use real-world references only where you can recognise them; do not invent facts about real people or brands.

## Rules for ChatGPT, Gemini and Claude
- ChatGPT and Gemini are the generators. Tell the user to attach their photo or original thumbnail in the same chat as the prompt (the prompt cannot carry the image). For several people's exact likeness, attach all photos in one chat.
- Claude does NOT generate raster images. Claude's job is the prompt: write it, then hand it to ChatGPT, Gemini or another image tool. If the user is in Claude and wants a picture, say so and give the prompt; do not claim an image was created.
- Whichever generator is used: render ONLY the specified words, spelled exactly, no gibberish lettering, no extra captions, logos or watermarks. Spelling the words out in quotes and stating "add no other words or letters" is the main defence against the generators' most common failure (garbled text).
- If the generator still garbles the text, the fallback is to generate with NO text ("render no text, letters, numbers, captions or watermarks") and add the words later in an editor. Offer this when the user's text is long, non-Latin or a name that must be exact. (Source: the app had a "no text at all" option for the same reason.)
- Use 16:9 (1280x720) for YouTube; set the ratio explicitly for other platforms (see `design-principles.md`).
- Design law to append to every generation, edit or standalone: "exactly ONE dominant focal point on a rule-of-thirds line, strong foreground/background separation, high contrast, tight 60-30-10 palette, cinematic directional lighting; if a person is shown, a sharp, realistic, undistorted face with ONE clear emotion and correct eyes and hands; bold enough to read at 120px." Avoid: clutter, muddy low-contrast colour, tiny text, plastic over-smoothed "AI" skin, warped faces, extra fingers or limbs, stray symbols.

## Text rule
Render only the exact words specified, in a heavy bold sans-serif with a strong outline or drop shadow, 3-5 BIG words maximum, spelled correctly. Add no other words, captions, logos, watermarks or random lettering. If the user wants no text: "render NO text, letters, numbers, captions or watermarks anywhere in the image." On-image text must follow the typeface and treatment rules in `design-principles.md`.

## Realistic humans: kill the AI face
Generators default to a waxy, symmetrical, dead-eyed face unless the prompt uses real photography language. Every prompt with a face should include:
- Camera and lens: "shot on an 85mm portrait lens at f/2.8, shallow depth of field" (35mm for environmental shots).
- Skin: "natural skin texture with visible pores and fine lines, no skin smoothing, subtle facial asymmetry". Perfect symmetry reads as AI.
- Light: "soft directional key light from one side, gentle shadow falloff, natural catchlights in the eyes". Flat even lighting is an AI tell.
- Expression: a precise candid emotion with muscle detail ("genuine surprised laugh, eyes slightly squinted, head tilted a few degrees") beats "shocked face". Engaged eyes, not a vacant stare.
- Grade: "Kodak Portra 400 film emulation, true-to-life skin tones" protects against the orange-plastic grade.
Forbidden in face prompts because they CAUSE the AI look: "hyperrealistic", "8K", "ultra detailed", "perfect face", "flawless skin", "beautiful person", "stunning".

Note (my guidance, consistent with the KEEP contract): when editing an attached photo, do not add camera or skin language that would change the real person; this section is for standalone and concept prompts.

## Design directive blocks
When the user chooses specific design options, emit only the non-default choices as explicit lines (so "let AI choose" really means hands-off):
- ON-IMAGE TEXT: `render exactly these words and nothing else: "<words>". Heavy bold sans-serif, very large, with a strong outline or drop shadow so it reads at 120px. Spell it exactly; add no other words or letters.` Or the no-text line above.
- COLOUR: preset or brand hex values in a 60-30-10 split (see `color-schemes.md`).
- COMPOSITION, one of: Face left / text right ("Subject occupies the LEFT third facing camera; keep the right two-thirds clean for text"); Face right / text left (mirror); Centred close-up ("Tight centred close-up of the face filling most of the frame"); Split screen ("Vertical split-screen composition with a clear divider down the middle"); Object hero ("The hero object centred and dominant, shot like a premium product photo"); or the user's own words.
- FACE: expression options were excited, shocked, serious, pointing, laughing, love/warm, or custom. Phrase as "one clear, believable <expression> expression, sharp, realistic, undistorted, eyes looking at the camera".
- INCLUDE elements, chosen from: arrow pointing to subject; yellow highlight box behind text; split screen / divider; glow / neon effect; brand logo badge; graph / chart; before/after; dark cinematic bars; circular portrait frame; emoji overlay; number / stat callout; floating text bubble. Remember these are niche devices: add one only if the user chose it or the content calls for it.
- The creator's own direction, copied closely.

## Thumbnail text suggestions
When asked for the words to put ON a thumbnail: give 5 options, each with a "headline" of 2-5 BIG words (legible at 120px), an optional 2-4 word "sub", and a one-line reason it earns the click. Each option takes a DIFFERENT angle (curiosity, a number, contrast, stakes). Never a full sentence, never generic. Same language as the topic. Check that the words add to the title instead of repeating it.

## Aesthetic checklist (run before outputting ANY image prompt)
1. Face: real-photo language present? AI-trigger words removed?
2. Text: typeface style, exact words and treatment specified? "Professionally kerned, vector-sharp"?
3. Palette: named colours with 60-30-10 roles? Grade named? Max 4 colours?
4. Composition: focal point placed, negative space reserved, separation and depth described?
5. Finish: ends with a quality anchor, for example "professional YouTube thumbnail photographed and art-directed by a top creative studio, editorial photography quality, natural film grain, not an AI-generated look".

## Anti-generic words and craft vocabulary
Words that produce generic AI looks (never use alone): stunning, beautiful, amazing, masterpiece, epic, hyperrealistic, extremely detailed, incredibly detailed, 8K, 4K ultra HD, aesthetic vibe, premium feel, clean minimalist (be specific instead).

Specificity wins: name exact colours ("deep navy #0D1B2A", not "dark blue"), exact typeface styles, and exact composition ("rule-of-thirds, subject at right intersection, 40% negative space left", not "well composed").
- Camera/film: "shot on Hasselblad X2D 45mm", "Kodak Portra 400 film emulation" (warm, desaturated), "Fujifilm Pro 400H" (neutral, clean), "f/2.8 depth of field".
- Lighting: "Rembrandt lighting", "large softbox key light, white seamless", "3-point studio lighting", "overcast diffused natural light".
- Texture: "natural film grain 400 ISO", "visible surface imperfections".
- Art direction: "editorial photography, Communication Arts annual", "Behance award winner", "designed by Pentagram".
- Human-craft signals for illustrated thumbnails: "offset print grain", "screen-print texture", "risograph dot halftone", "gouache brushwork", "vector Bezier precision", "Procreate brush texture".
- Composition vocabulary: "asymmetric left-weighted layout", "diagonal flow bottom-left to top-right", "magazine bleed full-frame crop", "rule-of-thirds focal point".

## Style vocabularies (only when the thumbnail is illustrated or non-photographic)
Pick one style and use its vocabulary, composition cue, colour limit and avoid-list. Most face-led YouTube thumbnails stay photographic; use these for explainer, brand or illustrated looks.
- Editorial illustration: ink linework, stippling, limited 3-colour Pantone spot palette, magazine-commission style. Composition: strong diagonal or triangular mass, 40%+ negative space. Max 3 colours. Avoid photorealism, 3D depth, glow, smooth AI gradients.
- Flat / geometric: clean flat vector, 2D, 4-colour palette, hard-edge shapes, no gradients/shadows/textures. Avoid anything implying depth.
- Isometric: 30-degree axonometric, muted palette with one vivid accent, for SaaS/fintech/tech. Max 5 tones. Avoid perspective distortion and photographic textures.
- 3D render: Blender/Keyshot/C4D quality, 3-point studio lighting, physically based materials, product centred at optical centre, f/2.8. Avoid cartoon shading, busy backgrounds, lens flare.
- Cartoon / character: bold consistent outlines, expressive pose, character fills 60-70% of frame, warm 5-colour palette. Avoid photorealism, T-poses, clip-art.
- Brutalism: thick 3-5px black borders, extreme contrast black/white plus exactly ONE neon, deliberate misalignment, xerox halftone grain. No pastels.
- Swiss / International: strict 12-column grid, Helvetica-style type, max 2 colours (for example red #ED1C24 plus black on white), photography cropped to grid rectangles. No ornaments or gradients.
- Glass / bento UI: near-black base (#0D1B2A), frosted cards at 10-15% white, 2 gradient glow colours, 2x3 bento grid, consistent 16px radius. Avoid light mode and skeuomorphism.
- Hand-drawn / organic: sketch and ink texture, warm cream paper #FAF0E6, 1-2 ink colours, imperfect linework. Avoid perfectly smooth vectors and neon.
- Dark luxury: near-black #0A0A0A, gold foil type (Pantone 871 C), high-contrast serif (Didot/Bodoni/Canela), centred, generous margins, single hero element. Never bright colours.
Quality anchors by style: editorial/flat "vector Bezier precision, print-ready CMYK, offset press quality"; 3D "Keyshot studio render, ray-traced reflections"; character "Procreate illustration, editorial commission quality"; Swiss "Communication Arts annual design, grid-aligned"; hand-drawn "scanned cold-press paper texture"; luxury "embossed foil print, fashion editorial".

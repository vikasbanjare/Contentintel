# Colour schemes and palette discipline (thumbnails)

## Contents
- Colour sourcing priority (read first)
- The 12 scheme archetypes (classify with these)
- Ready-to-use palettes with hex values (for generation)
- 60-30-10 discipline and named pairs by mood
- Grades, skin tones, value contrast

## Colour sourcing priority (strict order)
1. If the user gave BRAND COLOURS, build the palette from them. They override every niche default.
2. Otherwise KEEP the thumbnail's own existing palette and aesthetic. Do not recolour just to match a niche.
3. Only if a colour is genuinely broken (for example unreadable text) suggest a minimal fix that keeps the original mood.
Do not default to yellow. Do not make a clean, minimal or light thumbnail dark or over-saturated. The palette belongs to the user, not to a habit.

## The 12 scheme archetypes
Use these to classify ("which scheme is this?") or say "unclear". If the user named a target scheme, judge against it.

### Sky-blue growth
Bright daylight blue + clouds + a faint upward line-graph. Reads optimism/success — dominant in business/startup case-study thumbnails.

### Navy grid + growth graph
Dark navy background with a faint grid and a white/green upward line or area chart. The 'data/finance' look; makes white text and a cut-out face pop.

### Stock-chart green/red
Green-up / red-down chart with +/- figures. Instantly signals gains vs losses, winners vs losers, comparisons.

### Brand-matched
Palette pulled from the featured company's own brand colour (Fevicol blue, Netflix red/black, Airbnb coral, pink weddings). Ties the thumb to a recognisable brand.

### High-contrast complementary
Opposites that vibrate: teal/orange, blue/yellow, purple/yellow. The strongest in-feed pop.

### Bold saturated primary
Loud reds/yellows/blues at high saturation. Energetic, MrBeast-style.

### Dark + neon accent
Near-black background with ONE glowing accent (cyan, lime, magenta). Tech, gaming, drama.

### Bright + white space
Light, clean background with one strong accent. Pops on a dark feed; reads premium/educational.

### Warm dramatic
Reds/oranges/ambers, high energy and urgency. Good for stakes and emotion.

### Cool / tech
Blues/cyans, calm and trustworthy. Finance, software, explainer.

### Dark premium / photographic
Dark, real-photo or studio backdrop with bold light text and an accent-colour number. Reads premium/credible — common for interview & podcast thumbnails.

### Monochrome + single accent
One desaturated palette with a single saturated highlight on the focal point. Elegant, focuses the eye.

## Ready-to-use palettes with hex values (generation presets)
These are the high-CTR combinations the app offered as one-tap presets, each with exact hex values so the image model gets a real palette instead of a vague colour word. Roles are dominant / secondary / accent in a 60-30-10 split. Use them only when the user wants a scheme chosen for them; otherwise rule 1 or 2 above wins.

| Preset | Dominant | Secondary | Accent |
|---|---|---|---|
| Red / Black | #E10600 | #0B0B0D | #FFFFFF |
| Yellow / Navy | #FFC400 | #0A2540 | #FFFFFF |
| Teal / Orange | #0E7C7B | #FF6B1A | #F2F2F2 |
| Purple / Cyan | #6C2BD9 | #00E5FF | #FFFFFF |
| Green / Black | #00C853 | #101418 | #FFFFFF |
| Bold Mono | #111111 | #FFFFFF | #E10600 |

When a preset is chosen, state it in the prompt as: "COLOUR (use these exact colours in a 60-30-10 split): dominant #X, secondary #Y, accent #Z. Do not substitute other colours." For brand colours: "COLOUR (mandatory brand palette, 60-30-10): #A, #B, #C. Do not substitute."

## 60-30-10 discipline (name the palette in every prompt)
- 60% dominant field (one background colour or scene tone), 30% secondary (subject, clothing or panel), 10% accent (the ONE pop element: text highlight, arrow, prop). Max 4 deliberate colours in total.
- Named pairs by mood:
  - drama / tech: deep navy #0D1B2A + electric cyan accent
  - trust / finance: navy + emerald / green-up
  - energy / entertainment: charcoal + saturated yellow #FFD400
  - warm lifestyle: cream #FAF3E0 + terracotta
  - premium: near-black #0A0A0A + gold
  - calm / health: sage + warm ivory
- A cinematic grade beats raw saturation: "subtle teal-and-orange colour grade" (drama), "warm golden-hour grade" (lifestyle), "clean high-key grade" (education). Never write "vibrant colourful" alone, it produces a rainbow AI mess.
- Skin tones are sacred: accents go AROUND people, never tint the face.
- Contrast is planned: subject versus background must be a value (light/dark) contrast, not only a hue contrast. Check that it survives grayscale.
- Stand out from the platform: do not blend into YouTube's red/white UI; a dark thumbnail can pop on a white feed and the reverse. If every thumbnail in the niche is dark and blue, go bright and warm (practitioner heuristic).
- Highest-visibility text colours are yellow and white (practitioner claim from the CTR formula, not independently verified).

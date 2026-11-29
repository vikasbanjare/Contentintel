# Visuals and video: text-on-image rules, product fidelity, prompts, PNG export, QC

The principle: the creative director step writes only the SCENE and LAYOUT. YOU assemble the final prompts from fixed parts so the exact ad text, exact product (quantity, colour, parts), brand and technical spec can never be dropped or paraphrased.

## Contents
1. Which tool for what
2. Text-on-image rules
3. Product fidelity and paired products
4. Brand kit block, palette, fonts
5. Creative direction step (scene and layout)
6. Prompt template: Gemini / Google (image)
7. Prompt template: ChatGPT / OpenAI (image)
8. Video prompts (Veo, Sora) and the end card
9. Prompt template: Claude "finished PNG"
10. PNG export instructions
11. Quality check before use
12. Warnings to raise automatically

## 1. Which tool for what

- **Google (Nano Banana family in Gemini, Imagen, Ads Asset Studio):** strong photoreal scenes; small exact text can still fail; quote exact text. Google's own tips list text rendering among current limitations, so always verify. Name the font style, edit conversationally.
- **OpenAI (gpt-image-2 family in ChatGPT and the API):** put required words in quotes, describe their position and typography (font style, size, colour, placement), say "no other text", use medium or high quality for small text, check spelling. For edits say "change only X" and list what must stay the same (developers.openai.com/api/docs/guides/image-prompting).
- **Claude:** no raster image generation. It draws the finished ad with code (HTML/SVG at the exact pixel size, with exact copy as live text) and offers a PNG download. This is the most reliable way to get exact, editable copy, especially for Hindi and other non-Latin scripts.
- **Recommended workflow:** (1) generate the background or scene with NO text, (2) crop it to the exact export size, (3) lay out the copy in the Claude layout or an editor such as Canva, (4) export. Use the tools together: scene from Gemini or ChatGPT, then drop it into the Claude layout when the text must be perfect.
- Models return their own sizes: state the exact ratio and export size in the prompt, then crop or resize to spec before upload.
- Meta labels AI-generated or substantially edited images "AI info" (including background generation). Resizing and colour correction are not labelled.

## 2. Text-on-image rules

- Short text wins. **Headline 3 to 8 words (rule of thumb)**, one CTA button, optional offer badge, optional small print. Over 8 words: warn; image models misspell long text and viewers skim it.
- Quote every word exactly; say where each element sits; name font style and colour; add "Render ONLY this text. No other words, letters, numbers, logos or watermarks."
- Always read the result letter by letter. View at about 400 px wide to confirm it is readable at phone size.
- Non-Latin scripts (Hindi etc.): no vendor accuracy claims exist and models often misspell them. Use the Claude layout for exact text, or generate Scene only and add the text in an editor.
- Google image assets: Demand Gen and Display image assets should not carry text overlays. PMax allows overlays if each ratio also has one overlay-free image. Keep overlays small (20% of the image is a conservative default). So for Google image placements default to Scene only.
- Meta has no text-percentage rule; placement matters. Reels/Stories: keep the bottom of the frame free of text and logos (Meta: bottom 40% when the ad carries disclaimers). Place small print just above the bottom 40% on 9:16; along the bottom edge on other ratios.
- Video models mangle text: generate footage with NO on-screen text and add captions in editing. Make the end-card CTA/offer/small print with the Claude image prompt.
- Contrast: text must pass WCAG AA against its background (use a soft gradient scrim over photos).
- Default text mode: text on image for Meta image placements; Scene only for Google image placements; no text for video.

Text element lines (use these exact shapes, only for the fields the user supplied):
- Headline: "<text>" in <heading font style>, large and dominant, the highest-contrast element
- Subhead: "<text>" in <body font style>, about 40% of the headline size
- CTA button: a rounded button labelled "<text>", filled <colour name> <hex>, label centred and fully legible (high-contrast fill if no brand accent)
- Offer badge: "<text>" on a small circular or ribbon badge
- Small print <position>: "<disclaimer>" in <body font style>, small but legible, high contrast

## 3. Product fidelity and paired products

This was a real product bug: when the model chooses the subject, a pair of shoes comes out as one shoe. So always send an explicit SUBJECT line.

**Paired / counted-product map** (match against the product description, first hit wins):

| Product words | Subject rule to inject |
|---|---|
| shoes, sneakers, trainers, sandals, slippers, loafers, boots, heels, flip-flops, cleats, footwear, chappals, juttis, mojaris, kolhapuris, running shoes | a matching PAIR: both the left and the right shoe, placed together, same model, colour and lacing, both clearly visible |
| socks, gloves, mittens, earrings, cufflinks, anklets, jhumkas, studs | a matching PAIR with both pieces clearly visible |
| dumbbells, skates, shin guards, chopsticks | the complete PAIR, both items clearly visible |
| sunglasses, spectacles, eyeglasses, glasses, eyewear | one complete pair of glasses with both lenses and both temples, correctly shaped |
| watch(es) | the watch face fully visible and readable, strap complete |

Default subject line: "<first sentence of the product>: show the product exactly as sold, complete, in the correct quantity." With a paired hit: "<first sentence>: show <rule>."

**SUBJECT block (put in every image and video prompt):**
"SUBJECT (must be exactly right): <subject>. [If a product photo is attached: Use the attached product photo as the exact product: keep its design, colours, proportions and details; do not redesign it.] Correct quantity, no extra, missing or merged items, correct anatomy for any hands or people, no invented logos or packaging."

Ask the user for their real product photo whenever possible: without one, image models invent the product. Tell them to attach the same photo in Gemini, ChatGPT or Claude. Let the user list "never show" items and append them as AVOID.

## 4. Brand kit block, palette, fonts

Ask for (or infer) a brand kit: up to 5 hex colours in roles Primary, Secondary, Accent, Extra, Extra (60-30-10 balance), heading font, body font, style words, preferred imagery, logo file yes/no, things to avoid, notes.

- Style words: Minimal, Bold, Premium, Playful, Editorial, Techy, Warm, Natural, Luxury, Retro.
- Imagery: Photography, Product on clean background, Lifestyle photo, Illustration, 3D render, Flat graphic.
- Fonts (Google Fonts) and how to describe them to image models: Inter neutral modern sans; Poppins rounded geometric sans; Montserrat wide geometric sans; Manrope clean modern sans; Space Grotesk quirky techy grotesque sans; DM Sans low-contrast geometric sans; Plus Jakarta Sans friendly modern sans; Playfair Display high-contrast elegant serif; DM Serif Display bold display serif; Bricolage Grotesque characterful bold grotesque; Oswald tall condensed bold sans; Bebas Neue tall condensed all-caps display sans; Roboto neutral sans; Lato warm humanist sans; Noto Sans Devanagari clean Devanagari sans. Default when none given: "a bold clean sans-serif" (heading) and "a clean sans-serif" (body); Claude layout defaults to Poppins.
- Palette line format: "Primary dark blue #1E3A8A, Secondary white #FFFFFF, Accent orange #F97316". Name each colour in words (white/black/greys by lightness; otherwise light/dark + red, orange, yellow, green, teal, blue, purple, pink) AND give the hex, so models do not guess.
- Logo: image models must NOT draw a logo. The Claude layout places the real logo file, or a clean text wordmark of the brand name in the headline font if none exists.

## 5. Creative direction step (scene and layout only)

Write 1-5 directions (default 3) per placement. Do NOT write copy, hex codes or sizes here; those are added at assembly. Each direction:
- name, concept (one sentence)
- scene (60-120 words): subject arrangement of the product(s), setting, lighting, lens and camera angle, mood
- layout (25-40 words): where the headline, subhead, CTA, badge and small print sit, and which calm or dark area carries them
- Directions must differ in composition, setting and mood, not wording.
- Video: the first 3 seconds decide; show the product or outcome immediately; one camera idea per direction; add a storyboard of 3-5 beats [time, shot, onScreenText (<=6 words), voiceover].
- Add 3 short tips.
- Respect the placement ratio and safe zone (platform-specs.md section 7). The user's SUBJECT line overrides your ideas: arrange the product, do not change it.

Default layout when none given: "headline in the upper third on a calm area, product as the hero, CTA button bottom centre".

## 6. Prompt template: Gemini / Google (image)

```
A <ratio> (<W>x<H>) advertising image for <Brand>.
SCENE: <scene>
SUBJECT (must be exactly right): <subject block>
LAYOUT: <layout>
<TEXT BLOCK>
Brand: <name>
Palette: <palette line> (use these exact hex values, roughly 60/30/10)
Style: <style words>
Imagery: <imagery>
Keep the product and all text inside the central safe area (<placement safe zone>).
AVOID: <never-show items; brand avoid>
Quality: sharp commercial photography, true-to-life product, accurate proportions, no distortion, no extra limbs or fingers.
```

TEXT BLOCK when text is on the image:
```
TEXT ON THE IMAGE (render exactly, spelled exactly as written):
- <text element lines from section 2>
Render ONLY this text. No other words, letters, numbers, logos or watermarks.
```
TEXT BLOCK for Scene only:
```
Do not render any text, letters, numbers, logos or watermarks anywhere. Leave a clean, calm area for the headline: <layout>.
```

## 7. Prompt template: ChatGPT / OpenAI (image)

Identical to section 6 except the first line: `Create a <ratio> (<W>x<H>) advertising image for <Brand>.` Remind the user: attach the product photo; for edits say "change only X".

## 8. Video prompts and the end card

Veo (Gemini/Flow) opening: `Create a short vertical-ready ad video.` Sora opening: `Create a short ad video.` Body:
```
<scene> Sequence: <shot 1> Then <shot 2> Then <shot 3>
SUBJECT (must be exactly right): <subject block>
<brand lines>
Aspect ratio <ratio>, <W>x<H>. No on-screen text, captions or logos in the footage (captions are added in editing). Keep the product inside the safe zone: <safe zone>
Avoid: <items>
```
Then make the END CARD (last frame with CTA, offer, small print) with the Claude prompt in section 9, passing `endCard` = yes. Hook in the first 3 seconds; show the product or outcome immediately; captions on because most people watch muted.

## 9. Prompt template: Claude "finished PNG"

Fill the placeholders and give it to Claude (or run it yourself when you are Claude in an environment that can render HTML). If you are producing it for the user directly, follow it as the instructions.

```
Create a finished advertising IMAGE (not a web page) of exactly <W> x <H> px (<ratio>) for <Platform> <placement><, as the END CARD of a video ad (the last frame, with the CTA)>.
You will draw it with code, but what I see and download must be the IMAGE:
1. Build ONE self-contained HTML artifact whose visible content is ONLY the ad, scaled to fit the window (CSS transform scale, aspect ratio <ratio>). No headings, instructions or page chrome. Below it, one small button: "Download PNG (<W>x<H>)".
2. The button must export the ad at EXACTLY <W>x<H> px as ad-<ratio with x>.png, using html2canvas (https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js) after document.fonts.ready. If downloads are blocked in this view, say so and tell me how to save it at 100%.
3. Fonts: load from Google Fonts with <link href="https://fonts.googleapis.com/css2?family=<Font>:wght@400;600;800&display=swap" rel="stylesheet">.
4. TEXT ON THE IMAGE (spelled exactly, no other text):
   - <text element lines>   (or: "no text supplied: ask me for the headline and CTA first")
5. SUBJECT (must be exactly right): <subject>. Correct quantity, no extra, missing or merged items.
6. VISUAL: <scene> Layout: <layout>.
   Photo slot: a full-bleed <div id="photo"> with a brand-colour gradient fallback. If I attach a photo (a generated scene or my product photo), use it there (object-fit: cover) under a soft gradient scrim so the text stays high-contrast. If I attach none, illustrate the scene yourself with clean SVG shapes in the brand colours (accurate shapes and the correct quantity of the product; no clip-art).
7. BRAND: <brand>. Palette (exact hex): <palette line>. Style: <style>. Logo: <"I will attach logo.png; place it top-left at about 10% of the width with clear space, or use placeholder text LOGO if it is missing" | "use a clean text wordmark of the brand in the headline font">. Avoid: <items>.
8. Keep the product and all text inside the central safe area (<safe zone>). Contrast: text must pass WCAG AA against its background.
When it renders, show me the image and ask what to change.
```

## 10. PNG export instructions (give these to the user with the Claude layout)

- The artifact shows only the ad, scaled to fit the window; the button exports the full-size PNG at exactly the placement's pixel size (for example 1440x1800 for Meta Feed 4:5), named like `ad-4x5.png`, via html2canvas after fonts load.
- If the button's download is blocked in the preview, save/screenshot the ad at 100% zoom, or open the artifact in its own tab and use the button there.
- Iterate by chat: "bigger headline", "switch to 9:16", "swap to the dark variant". Re-export after each change.
- Check the exported file size against the placement limit (Meta 30 MB; Google images 5 MB).
- For a Google image placement that disallows overlays, export the Scene-only version (no text) and, for PMax, also one with overlay if wanted.

## 11. Quality check before use

AI images fail in predictable ways. Check every generated asset:
1. Product matches the SUBJECT line: right quantity (a pair is a full pair), colour, proportions and all parts.
2. No extra, missing, merged or melted items. Hands, fingers and faces look natural.
3. No invented logos, badges, packaging or brand names.
4. (If text on image) every word spelled exactly as written: read it letter by letter. Text readable at phone size (view at about 400 px wide).
5. (If non-Latin script) Hindi or other non-Latin text is perfect; if not, put the text on in the Claude layout or an editor.
6. Video: the first 3 seconds show the product or outcome; captions added in editing. Image: text and product inside the safe zone and not touching the edges.
If anything fails, edit the prompt and regenerate; attach the real product photo to keep the product exact. For edits, "change only X".

## 12. Warnings to raise automatically

- Text on image but no headline given: red.
- Headline over 8 words: yellow (rule of thumb).
- Non-Latin text on image: yellow, recommend Claude layout.
- Google Demand Gen/Display image with text: yellow (overlay rule).
- Image small print on 9:16: yellow reminder to keep it above the bottom 40%.
- No product photo supplied: remind that models invent the product.

## On-image CTA versus the native button (practitioner guidance, not a platform rule)

Meta adds its own call-to-action button under every ad, so an on-image "button" is a visual cue, not a working control. It is still worth including: it tells the eye where to look, and on full-screen Stories and Reels the native button can sit under the safe-zone area. Keep the wording identical to the real button (for example "Shop now" on the image and Shop now as the CTA), never promise something the button does not do, and do not draw a fake "Close" or "Play" control. Google image assets: leave out the button altogether when the asset is text-free.

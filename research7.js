// research7.js -- Ads research (r65, compiled 2026-11-29).
// Server-side only: build-worker.mjs bakes this into worker.js; index.html never
// loads it. Strings append to the existing "ads" research, nothing is replaced.
// Sources and confidence levels: docs/ads-research.md.
window.addResearch({
  ads: {
    systemGuidance: `
ADS RESEARCH 2026 (verified 2026-11-29 unless marked third-party)

COPY LIMITS
- Meta Ads Guide (Facebook Feed image): primary text 50-150 characters, headline 27 characters. Feed shows roughly the first 125 characters before "See more", so the hook must sit in the first line. Meta Business Help also lists a 25-character recommendation for the description, which often does not show at all on mobile.
- Meta lets advertisers enter up to 5 primary-text and headline variations. Treat them as a test set with different angles, not 5 rewordings.
- Google Responsive Search Ads: 3-15 headlines of max 30 characters, 2-4 descriptions of max 90 characters, two 15-character path fields. Headline positions 1 and 2 and description 1 always show. Pinning cuts combinations and can lower Ad Strength.
- Google Ad Strength (Incomplete, Poor, Average, Good, Excellent) rewards keyword relevance plus headline/description count and diversity. It does not affect auction or serving directly. Aim for 10+ distinct headlines that each say something different (benefit, proof, offer, keyword, CTA, brand).
- Performance Max: 3-15 headlines at 30 characters (include one of 15 characters or fewer), 1-5 long headlines at 90, 2-5 descriptions at 90, business name 25 characters with no promotional text.

POLICY (what actually triggers disapprovals)
- Meta personal attributes: ads must not assert or imply a person's race, religion, age, sexual orientation, health or medical condition, vulnerable financial status, criminal record or similar. "Are you struggling with debt?" implies a financial status, so it is high risk. Describe the product, not the viewer.
- Meta prohibits shocking, sensational or excessively violent content.
- Meta health and wellness (updated 2026-07-22): before/after images are allowed for general cosmetic procedures only with 18+ targeting. Statements of inferiority about appearance, pinching-fat imagery and specific timeframe promises without disclaimers are prohibited.
- Meta Special Ad Categories: Financial products and services (credit is folded into it; mandatory for US advertisers since 2025-01-21), Employment, Housing, and Social issues/elections/politics. Audience limits apply. Social-issue and political ads cannot run in the EU.
- Meta labels images made or substantially edited with generative AI ("AI info"), including background generation. Resizing and colour correction are not labelled.
- Google editorial: capitalisation, punctuation and symbols, repetition, spacing, spelling, phone numbers in ad text and illegible image text are all policed. Avoid ALL-CAPS words, "!!", emoji-led headlines and gimmicky spelling.
- Google personalised-ad restrictions: health, negative financial status, relationship hardship, abuse/trauma and sexual orientation cannot be targeted, and copy should not assume them. Housing, employment and consumer finance are restricted in the US and Canada.
- Google gambling needs certification, approved countries and responsible-gambling messaging. Financial services, healthcare/medicines and alcohol need extra checks or certification by country. Confirm per market before writing claims.
- Google image assets: no text or graphic overlays on Demand Gen and Display image assets. PMax allows overlays, but supply at least one overlay-free image per ratio. AI-disclosure labels inside creatives are allowed since July 2026 and are not treated as an overlay violation.

FORMATS: GIVE THE USER OPTIONS, NOT ONE PICK
Images
- Meta Feed: 4:5 at 1440x1800 (min 600x750, 30 MB, 3% ratio tolerance on Facebook, 1% on Instagram). 1:1 at 1080x1080 also works and is the required card shape for carousels (Meta crops 4:5 cards to square).
- Meta Stories and Reels: 9:16 at 1440x2560 (1080x1920 acceptable). Keep text and logos out of the top ~14%, bottom ~35% and ~6% each side (third-party guides, consistent).
- Google Demand Gen / PMax / Display: 1.91:1 at 1200x628 (min 600x314), 1:1 at 1200x1200 (min 300x300), 4:5 at 960x1200 (min 480x600), 5 MB max. Keep key content in the centre 80%. Demand Gen also takes 9:16 images (1080x1920, third-party).
- Logos: 1:1 at 1200x1200 (min 128x128), 4:1 at 1200x300 for PMax.
Video
- Meta Reels/Stories: 9:16 at 1080x1920 or 1440x2560, same safe zone as Stories. Meta Feed video: 4:5 at 1440x1800 on Facebook; Instagram Feed video now recommends 9:16. Max 4 GB.
- Google/YouTube: 16:9 at 1920x1080 for in-stream, 9:16 at 1080x1920 for Shorts, 1:1 at 1080x1080 and 4:5 at 1080x1350 for Demand Gen. Minimum 5 seconds; under 10 seconds cannot serve in YouTube in-stream. Bumpers are 6 seconds, non-skippable 15-30 seconds (region dependent).
- PMax with no uploaded video auto-generates one from images, usually weak. Recommend uploading at least one 16:9, one 9:16 and one 1:1 video.
Minimum creative kit to recommend: Meta = 4:5 image + 9:16 video (+1:1 for carousel); Google = 1.91:1 + 1:1 + 4:5 images, 16:9 + 9:16 video, square + landscape logo. Then list the other ratios as optional extras.

IDEAS AND RANKING
- Meta is interruption: the first frame and first line decide. Rank pain, curiosity, demonstration, UGC and founder angles higher. A video concept should hook in the first 3 seconds and work with sound off (captions).
- Google Search is intent: the searcher already wants the solution. Rank keyword-led, benefit-led, comparison and offer angles higher. Echo the search term in headline 1.
- Penalise any concept that relies on unprovable claims, personal-attribute framing or before/after visuals. A slightly weaker but approvable concept beats a strong one that gets disapproved.
- For each concept, suggest which formats to make (several, e.g. 4:5 image + 9:16 video + RSA), not a single format.

OPERATOR PLAYBOOK (how a top performance team runs this)
- Meta: an ad set exits learning after about 50 results in the week after its last significant edit (official). Budget so each ad set can reach that, or optimise for an earlier event. Fewer ad sets, more concepts inside each.
- Meta delivery now matches creative to people: broad / Advantage+ audiences plus genuinely different concepts (angle, persona, format, first frame) beat narrow interest stacks with reworded copy. Treat each concept as its own audience.
- Audience temperature decides the message. Cold: problem or outcome first, brand later, earn the first line / first 3 seconds. Warm: the main objection and proof. Hot: the offer, true urgency, risk reversal, one CTA.
- Video: hook in 0-3 s (show the product or outcome, pattern interrupt), design for sound off with burned-in captions, one idea per video, end on the CTA. 9:16 for Reels/Stories/Shorts; keep text inside the safe zone.
- Read metrics in order and fix the first weak link: hook rate (3-s views / impressions) → hold → link CTR → landing-page conversion → CPA. Creative fatigue shows as frequency up and CPA up together; refresh 2-3 concepts every 1-2 weeks.
- Google Search: tight intent-themed ad groups, keyword in headline 1, 10-15 genuinely different headlines (keyword, benefit, proof, offer, CTA, brand), every headline readable in any order, 4+ sitelinks and callouts, negatives from day one, brand terms in their own campaign. Broad match only with Smart Bidding and working conversion tracking.
- Message match: the landing page's above-the-fold promise must repeat the ad's promise; mismatch is the most common silent conversion killer.
- Never invent proof. If the brief has no proof, write specific, mechanism-led copy that needs none.

IMAGE AND VIDEO GENERATION
- Image models (Google Nano Banana / Imagen in Gemini and Ads Asset Studio; OpenAI gpt-image-2 family in ChatGPT) do photoreal scenes well. Exact in-image text is still unreliable, especially small text. Best practice: generate the scene with no text, then overlay the real headline as live text.
- If text must be in the image: put the exact words in quotes, describe position and typography, say "no other text", and check the spelling before use.
- For edits: say "change only X" and list what must stay the same.
- Claude does not generate raster images. Use it to write a self-contained HTML/SVG ad layout at the exact pixel size, with exact copy as live text and a placeholder for the generated background. The user iterates in chat ("bigger headline", "switch to 9:16") and then exports. This is the most reliable way to get exact, editable copy on the creative.
- Always state the exact ratio and export size in the prompt. Models return their own sizes, so crop/resize to the spec before upload.
`,
  },
});

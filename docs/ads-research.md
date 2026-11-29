# Ads research: Meta + Google specs, policy, formats (2026-11-29)

Backs the r65 Ads tab (`src-v2/ci-ads.jsx`) and the private prompt research in
`research7.js`. That file is baked into `worker.js` and never shipped in
`index.html`. Re-check the **third-party** rows before a large spend.

**Confidence:** *official* = read on the platform's own page · *third-party* = consistent across several 2026 spec guides, not read on the official page · *unverified* = not confirmed.

## 1. Copy limits

| Platform | Field | Limit | Confidence | Source |
|---|---|---|---|---|
| Meta Feed | Primary text | 50–150 chars recommended; ~125 visible before "See more" | official (range) / third-party (125 cut-off) | facebook.com/business/ads-guide/update/image/facebook-feed |
| Meta Feed | Headline | 27 chars | official | same |
| Meta | Description | 25 chars recommended; often hidden on mobile | official | facebook.com/business/help/223409425500940 |
| Meta | Variations | Up to 5 primary-text and headline options | official | same |
| Google RSA | Headlines | 3–15, max 30 chars each | official | support.google.com/google-ads/answer/7684791 |
| Google RSA | Descriptions | 2–4, max 90 chars each; path fields 15 chars | official | same |
| Google RSA | Ad Strength | Incomplete → Excellent; based on keyword relevance and headline/description count and diversity; does not affect the auction | official | support.google.com/google-ads/answer/9921843 |
| Google PMax | Text | 3–15 headlines at 30 (one at 15 or fewer), 1–5 long headlines at 90, 2–5 descriptions at 90, business name 25 | official | support.google.com/google-ads/answer/17091269 |

## 2. Image formats

| Platform · placement | Ratio | Export size | Minimum | Max file | Notes | Confidence |
|---|---|---|---|---|---|---|
| Meta Facebook/Instagram Feed | 4:5 | 1440×1800 | 600×750 (FB) | 30 MB | Ratio tolerance 3% FB, 1% IG | official |
| Meta Feed square, carousel, Marketplace, Right column | 1:1 | 1080×1080 | 600×600 | 30 MB | Carousel cards must be 1:1 | third-party |
| Meta Stories & Reels | 9:16 | 1440×2560 (1080×1920 ok) | 500 px wide | 30 MB | Safe zone: keep the top ~14%, bottom ~35% and ~6% per side free of text and logos | third-party |
| Google Demand Gen / PMax / Display | 1.91:1 | 1200×628 | 600×314 | 5 MB | Key content in the centre 80% | official |
| Google Demand Gen / PMax / Display | 1:1 | 1200×1200 | 300×300 | 5 MB | | official |
| Google Demand Gen / PMax | 4:5 | 960×1200 | 480×600 | 5 MB | | official |
| Google Demand Gen | 9:16 | 1080×1920 | — | 5 MB | | third-party |
| Google logos | 1:1 / 4:1 | 1200×1200 / 1200×300 | 128×128 / 512×128 | 5 MB (Demand Gen logo 150 KB) | | official (PMax) |

Google image assets: **no text overlays** on Demand Gen and Display image assets. PMax allows overlays, but supply at least one overlay-free image per ratio (support.google.com/adspolicy/answer/10347108). AI-disclosure labels inside creatives are allowed since July 2026 (support.google.com/adspolicy/answer/17257106).

## 3. Video formats

| Platform · placement | Ratio | Size | Length | Max file | Confidence |
|---|---|---|---|---|---|
| Meta Reels | 9:16 | 1440×2560 or 1080×1920 | IG Reels up to 15 min | 4 GB | third-party |
| Meta Stories | 9:16 | 1440×2560 | FB 1 s–3 min; IG 1 s–60 min | 4 GB | third-party |
| Meta Facebook Feed | 4:5 | 1440×1800 | 1 s–241 min | 4 GB | third-party |
| Meta Instagram Feed | 9:16 (now recommended) | 1080×1920 | 1 s–60 min | 4 GB | third-party |
| Google Demand Gen | 1:1 / 4:5 | 1080×1080 / 1080×1350 | min 5 s | 256 GB | official (13704860) |
| Google YouTube in-stream / Demand Gen | 16:9 | 1920×1080 (min 1280×720) | under 10 s cannot serve in-stream; skippable 6 s–3 min; bumper 6 s | per YouTube | third-party |
| Google YouTube Shorts / Demand Gen | 9:16 | 1080×1920 (min 720×1280) | — | per YouTube | third-party |

**Minimum kit to recommend:**
- **Meta:** 4:5 image, 9:16 video, and a 1:1 image if you run carousels.
- **Google:** 1.91:1, 1:1 and 4:5 images; 16:9 and 9:16 video; square and landscape logos.

Every other ratio above is an optional extra. The app lists them all, so the choice stays with the user.

## 4. Policy that affects copy

- **Meta personal attributes:** ads must not assert or imply race, religion, age, sexual orientation, health, vulnerable financial status, criminal record and similar (transparency.meta.com/policies/ad-standards). Phrases like "Are you…" are risky by inference; Meta does not name the phrasing itself.
- **Meta:** no shocking or sensational content.
- **Meta health and wellness (updated 2026-07-22):**
  - Before/after images are allowed for general cosmetic procedures only, with 18+ targeting.
  - Prohibited: statements of inferiority about appearance, pinching-fat imagery, and timeframe promises without a disclaimer.
- **Meta Special Ad Categories:** Financial products and services (absorbed Credit; mandatory in the US since 2025-01-21), Employment, Housing, Social issues/elections/politics. No social-issue or political ads in the EU (facebook.com/business/help/298000447747885).
- **Meta AI labels:** an "AI info" label is applied to images generated or substantially edited with AI tools, including background generation.
- **Google editorial:** capitalisation, punctuation and symbols, repetition, spacing, spelling, phone numbers in ad text, illegible image text (support.google.com/adspolicy/answer/6021546). No numeric thresholds are published.
- **Google personalised-ad restrictions:** health, negative financial status, relationship hardship, abuse/trauma, sexual orientation. Housing, employment and consumer finance are restricted in the US and Canada (support.google.com/adspolicy/answer/143465).
- **Google gambling:** certification and responsible-gambling messaging required; policy updated August 2026.

## 5. Image tools

- **Google:** the Nano Banana family (Gemini, Ads Asset Studio). Strong scenes; small exact text can still fail; quote exact text.
- **OpenAI:** the gpt-image-2 family (gpt-image-2.5 / 2.6) in ChatGPT and the API. Guidance:
  - put required words in quotes;
  - describe their position and typography;
  - say "no other text";
  - for edits, say "change only X" (developers.openai.com/api/docs/guides/image-prompting).
- **Claude:** no raster image generation. Use it to write a self-contained HTML/SVG layout at the exact pixel size, with live, exact copy, and iterate by chat.
- **Workflow the app recommends:**
  1. Generate the background with no text.
  2. Crop it to the exact export size (the app does this automatically).
  3. Lay out the copy in Claude HTML or Canva.
  4. Export.

## 6. Launch and export facts used by the app (r66)

- **Meta learning phase:** "This usually occurs after about 50 results in the week after the ad set's last significant edit." Editing during learning resets it (facebook.com/business/help/112167992830700). This is official, and the Launch plan computes the budget needed from it. The kill and scale rules there are labelled as operator rules of thumb.
- **Google Ads Editor CSV columns:**
  - Headlines and descriptions: `Headline 1`…`Headline 15` (+ `Headline N position`) and `Description 1`…`Description 4`.
  - Other columns: `Path 1`, `Path 2` (15 characters each), `Final URL`, `Campaign`, `Ad group` (support.google.com/google-ads/editor/answer/57747).
  - The Write step exports an RSA file and a keywords file (`Keyword`, `Criterion Type`).
- **Google sitelink text:** 25 characters (support.google.com/google-ads/answer/2375416), official. Sitelink description lines (35) and callouts (25) are the long-standing limits but were not re-read on this pass.
- **UTM templates:**
  - Meta: dynamic URL parameters `{{campaign.name}}`, `{{adset.name}}`, `{{ad.name}}`.
  - Google: tracking template with `{lpurl}`, `{creative}` and `{keyword}`, with auto-tagging kept on.

## 7. Gaps (not verified)

- Meta hard maximums for primary text, headline and description, and the exact "See more" cut-off.
- Meta per-placement truncation for Reels and Stories headlines.
- Official confirmation of the 14/35/6% Stories/Reels safe zone (only third-party guides read).
- Google pages not read: alcohol, healthcare, political, trademark, misrepresentation, unacceptable business practices, and the capitalisation/punctuation sub-pages.
- Google Demand Gen 9:16 image spec on the official page.

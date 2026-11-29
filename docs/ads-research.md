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

## 8. Ad writing craft (r68 research)

Confidence tags: **official** (platform page), **practitioner** (industry source), **unverified**.

- **Meta length:** primary text of 125 characters and 1-3 lines is recommended. Truncation depends on placement and device. (official, facebook.com/business/help/223409425500940)
  - The Ads Guide gives a 27-character headline for Facebook Feed. The Help Center text page lists 40. The app uses 27, the stricter figure.
- **Advantage+ text variations:** up to 5 variations of primary text and headline from your input. (official)
  - Claims that Advantage+ also rewrites text inside images came from a single practitioner source. They are **unverified** and not used in the app.
- **Google RSA guidance:**
  - Unique headlines across angles; repetition lowers Ad Strength. Avoid pinning. (official, support.google.com/google-ads/answer/9921843 and 6167122)
  - Google states about 15% more clicks and conversions on average from Poor to Excellent Ad Strength, and recommends 2 or more RSAs rated Good or Excellent per ad group. (official/platform data)
  - The headline mix (keyword, benefit, proof, offer, CTA, brand) is a **practitioner** convention, used as a soft checklist.
- **No measured lift found** from Meta or Google for these, so they are applied as method only, not claimed as proven:
  - hook types, emoji, numbers, questions, social proof
  - PAS/AIDA/BAB frameworks, reading level
  - Hinglish or vernacular copy
- **Hook rate** (3-second views ÷ impressions): about 20-25% decent, 30%+ strong, under 15% weak (practitioner). One dataset found it did not predict top spenders, so use it as a diagnostic.

## 9. Visuals with text (r68 research)

- Meta no longer has a text-percentage rule. Guidance is about placement. (practitioner summary of Meta's text-overlay page)
- **Reels/Stories:** Meta's own page says to keep the bottom 40% free of text and logos when the ad carries disclaimers (official, facebook.com/business/help/980593475366490). Meta's Reels guidance says 85% of videos on social are watched without sound (snippet only, re-verify).
- **Google image assets:**
  - Demand Gen/Display: text and logo overlays should be avoided.
  - Performance Max: overlays allowed, but include one overlay-free image per ratio. (official, support.google.com/adspolicy/answer/10347108)
  - The "20% of the image" overlay limit is official for App campaigns only. The app uses it as a conservative default.
- **OpenAI image models (official cookbook):**
  - Put literal text in quotes.
  - Specify font style, size, colour and placement.
  - Use medium or high quality for small text.
  - Check spelling.
- **Google Nano Banana (official guide):** quote the words, name the font style, edit conversationally. Google's own tips list text rendering among current limitations, so always verify.
- **Non-Latin scripts** (Hindi, etc.): no vendor accuracy claims found. The app warns and recommends the Claude layout (exact text) for these.
- **Product accuracy:** this was a product bug. Prompts previously let the model choose the subject, so a pair of shoes could come out as one shoe. The app now sends an explicit SUBJECT line with a paired-product rule, optional product photo, and a quality checklist.
- **No sourced performance data** was found for layout patterns, UGC vs polished, CTA button style, or video vs static. These are used as templates, not claims.

## 10. Compliance and disclaimers (r68 research; NOT legal advice)

Most wording below came from prior knowledge, not primary-source reading, and is labelled **suggested, confirm with a lawyer** in the app.

**Verified on official or regulator sources:**
- **India coaching ads (CCPA 2024 guidelines):**
  - No guaranteed selection, job or rank claims; no false urgency.
  - Rank, name, course and duration must be disclosed beside student photos.
  - Written consent is needed for testimonials.
  - Disclaimers must be prominent and in the same font as the claim.
  - Source: ccpa.doca.gov.in, PIB PRID=2073013.
- **India online money gaming:** the Promotion and Regulation of Online Gaming Act 2025, s.6, prohibits advertising online money games (meity.gov.in). The app blocks generation for the gaming category when the market is India.
- **Meta special ad categories** (financial products and services, employment, housing, social issues/politics). The financial category was mandatory for US advertisers from 2025-01-21.
- **Standard Indian mutual fund line:** "Mutual fund investments are subject to market risks, read all scheme related documents carefully." (practitioner-confirmed; older SEBI circulars use different wording)

**From prior knowledge, confirm before relying on them:**
- **RERA number in real-estate ads.**
- **Insurance line:** "Insurance is the subject matter of solicitation."
- **ASCI risk disclaimer for crypto/virtual digital assets.**
- **RBI digital-lending ad content** (lender name, APR, fees).
- **FSSAI, AYUSH and Drugs and Magic Remedies Act** limits on health claims (54 listed conditions).
- **ASCI/CCPA influencer disclosure** rules and the Consumer Protection Act 2019 penalties.
- **FTC** endorsement and earnings-claim rules (US).
- **Meta/Google placement of disclosures:** keep required information visible without "See more"; Google needs disclosures in the ad or an easy-to-find landing page.

**Not verified at all:**
- Google India financial and crypto certification specifics, and Meta/Google 2026 healthcare changes.
- IRDAI 2026 advertisement regulation text.
- India synthetic-media labelling rule (final text and thresholds).
- Whether SEBI finfluencer rules bind non-regulated advertisers.

**In the app:** a Compliance card sets the market (India, US, UK, EU, Other), shows category rules, offers suggested disclaimers (editable, with a note on each), and lets you write your own. A disclaimer can be added to Meta primary text and image small print. It warns on unfilled [brackets], a missing disclaimer in regulated categories, and risky claims per category. It blocks generation for banned categories in the chosen market.

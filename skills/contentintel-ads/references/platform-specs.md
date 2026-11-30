# Platform specs: copy limits, image and video formats

Compiled 2026-11-29. Confidence tags: **official** = read on the platform's own page; **third-party** = consistent across several 2026 spec guides but not read on the official page (the app also calls this "secondary"); **unverified** = not confirmed. Re-check every third-party row before a large spend.

## Contents
1. Copy limits (Meta, Google RSA, PMax, sitelinks, callouts)
2. Which Meta headline figure to use (27 vs 40)
3. Image formats (every ratio and size)
4. Video formats
5. Minimum creative kit
6. Google image-asset text rule
7. Safe zones
8. Gaps (not verified)

## 1. Copy limits

| Platform | Field | Limit | Confidence | Source |
|---|---|---|---|---|
| Meta Feed | Primary text | 50-150 chars recommended; about 125 visible before "See more" | official (range) / third-party (125 cut-off) | facebook.com/business/ads-guide/update/image/facebook-feed |
| Meta Feed | Headline | 27 chars | official | same |
| Meta | Description | 25 chars recommended; often hidden on mobile | official | facebook.com/business/help/223409425500940 |
| Meta | Variations | Up to 5 primary-text and headline options (Advantage+ text variations) | official | same |
| Google RSA | Headlines | 3-15, max 30 chars each | official | support.google.com/google-ads/answer/7684791 |
| Google RSA | Descriptions | 2-4, max 90 chars each | official | same |
| Google RSA | Path fields | two, 15 chars each | official (Ads Editor CSV doc) | support.google.com/google-ads/editor/answer/57747 |
| Google RSA | Ad Strength | Incomplete, Poor, Average, Good, Excellent. Based on keyword relevance and headline/description count and diversity. Does not affect the auction directly | official | support.google.com/google-ads/answer/9921843 |
| Google PMax | Text | 3-15 headlines at 30 (include one at 15 or fewer), 1-5 long headlines at 90, 2-5 descriptions at 90, business name 25 (no promotional text) | official | support.google.com/google-ads/answer/17091269 |
| Google | Sitelink text | 25 chars | official | support.google.com/google-ads/answer/2375416 |
| Google | Sitelink description lines | 35 chars each | long-standing limit, not re-read on the 2026 pass (treat as third-party) | - |
| Google | Callouts | 25 chars | long-standing limit, not re-read on the 2026 pass (treat as third-party) | - |

RSA behaviour worth knowing: headline positions 1 and 2 and description 1 always show. Pinning cuts the number of combinations and can lower Ad Strength. Headlines must make sense in ANY order and combination.

Other Meta CTA button labels the workflow chooses from: Learn more, Shop now, Sign up, Book now, Get offer, Get quote, Contact us, Download, Apply now, Subscribe, Order now, Send message, Call now, Watch more.

## 2. Which Meta headline figure to use

The Ads Guide gives a 27-character headline for Facebook Feed. The Help Center text page lists 40. Older notes in the research corpus say "about 40 chars max (about 27 on mobile)" and a ~30-char link description. **Use 27 (headline) and 25 (description)**: they are the stricter figures and what shows on mobile. The lint script uses these.

Meta hard maximums for primary text, headline and description, and the exact "See more" cut-off, are not verified (see section 8). Truncation depends on placement and device. Meta recommends 1-3 lines.

## 3. Image formats

| Platform and placement | Ratio | Export size | Minimum | Max file | Notes | Confidence |
|---|---|---|---|---|---|---|
| Meta Facebook/Instagram Feed | 4:5 | 1440x1800 | 600x750 (FB) | 30 MB | Ratio tolerance 3% on FB, 1% on IG. No overlay UI; keep text inside the frame edges | official |
| Meta Feed square, carousel, Marketplace, Right column | 1:1 | 1080x1080 | 600x600 | 30 MB | Carousel cards must be 1:1; Meta crops 4:5 cards. Tolerance 3% | third-party |
| Meta Stories and Reels image (FB + IG) | 9:16 | 1440x2560 (1080x1920 acceptable) | 500 px wide | 30 MB | Tolerance 1%. Safe zone: keep the top ~14%, bottom ~35% and ~6% per side free of text and logos. Meta says keep the bottom 40% free when the ad carries disclaimers | third-party (zone) / official (40% disclaimer line) |
| Google Demand Gen / PMax / Display | 1.91:1 | 1200x628 | 600x314 | 5 MB | Key content in the centre 80% | official |
| Google Demand Gen / PMax / Display | 1:1 | 1200x1200 | 300x300 | 5 MB | Key content in the centre 80% | official |
| Google Demand Gen / PMax | 4:5 | 960x1200 | 480x600 | 5 MB | Key content in the centre 80% | official |
| Google Demand Gen | 9:16 | 1080x1920 | - | 5 MB | Image spec not confirmed on the official page | third-party |
| Google logos | 1:1 / 4:1 | 1200x1200 / 1200x300 | 128x128 / 512x128 | 5 MB (Demand Gen logo 150 KB) | | official (PMax) |

Models return their own sizes, so always state the exact ratio and export size in the prompt and crop or resize to spec before upload.

## 4. Video formats

| Platform and placement | Ratio | Size | Length | Max file | Safe-zone / notes | Confidence |
|---|---|---|---|---|---|---|
| Meta Reels | 9:16 | 1440x2560 or 1080x1920 | IG Reels up to 15 min | 4 GB | Same 14/35/6% zone as Stories (bottom 40% if disclaimers). Hook in first 3 s; captions on, since most watch muted | third-party |
| Meta Stories | 9:16 | 1440x2560 | FB 1 s-3 min; IG 1 s-60 min | 4 GB | as above | third-party |
| Meta Facebook Feed | 4:5 | 1440x1800 | 1 s-241 min | 4 GB | Keep text inside frame edges; burned-in captions | third-party |
| Meta Instagram Feed | 9:16 (now recommended) | 1080x1920 | 1 s-60 min | 4 GB | | third-party |
| Google Demand Gen | 1:1 / 4:5 | 1080x1080 / 1080x1350 | min 5 s | 256 GB | Minimum 5 seconds | official (support.google.com/google-ads/answer/13704860) |
| Google YouTube in-stream / Demand Gen | 16:9 | 1920x1080 (min 1280x720) | under 10 s cannot serve in-stream; skippable 6 s-3 min; bumper 6 s; non-skippable 15-30 s (region dependent) | per YouTube | Brand and product in the first 5 s (before Skip) | third-party |
| Google YouTube Shorts / Demand Gen | 9:16 | 1080x1920 (min 720x1280) | - | per YouTube | Keep text in the central area clear of the Shorts UI | third-party |

PMax with no uploaded video auto-generates one from images, usually weak. Recommend uploading at least one 16:9, one 9:16 and one 1:1 video.

## 5. Minimum creative kit

- **Meta:** 4:5 image, 9:16 video, and a 1:1 image if you run carousels.
- **Google:** 1.91:1, 1:1 and 4:5 images; 16:9 and 9:16 video; square and landscape logos.

Every other ratio above is an optional extra. List them and let the user choose; do not force one pick.

## 6. Google image-asset text rule

- Demand Gen and Display image assets: **no text or graphic overlays**.
- PMax allows overlays, but supply at least one overlay-free image per ratio (support.google.com/adspolicy/answer/10347108).
- The "20% of the image" overlay limit is official for App campaigns only. The workflow uses it as a conservative default for any overlay.
- AI-disclosure labels inside creatives are allowed since July 2026 and are not treated as an overlay violation (support.google.com/adspolicy/answer/17257106).
- Meta no longer has a text-percentage rule; guidance is about placement.

## 7. Safe zones (quick reference)

- Meta Stories/Reels: top ~14%, bottom ~35%, sides ~6% free of text and logos (third-party). Official Meta line: bottom 40% free when the ad carries disclaimers (facebook.com/business/help/980593475366490).
- Google images: centre 80% for key content (official).
- Feed 4:5 / 1:1: keep text inside the frame edges; no overlay UI.

## 8. Gaps (not verified)

- Meta hard maximums for primary text, headline and description; exact "See more" cut-off.
- Meta per-placement truncation for Reels and Stories headlines.
- Official confirmation of the 14/35/6% Stories/Reels safe zone (only third-party guides read).
- Google Demand Gen 9:16 image spec on the official page.
- Sitelink description (35) and callout (25) limits were not re-read in 2026.

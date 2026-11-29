# Launch plan: structure, learning-phase maths, kill and scale rules, UTM, checklist

Labels: **official** = Meta/Google page. **Rule of thumb** = operator convention with no platform backing; present it as such and never as a guarantee.

## Contents
1. Inputs to collect
2. Meta learning-phase maths (official threshold)
3. Meta plan
4. Google plan
5. Kill and scale rules (rules of thumb)
6. UTM templates
7. Google Ads Editor CSV format
8. Pre-launch checklist
9. Worked example

## 1. Inputs to collect

Currency (₹, $, EUR, GBP, A$, AED), **daily budget per platform**, **target cost per result** (cost per sale, lead, click or install; the objective decides which). Tell the user to use real numbers: what one sale or lead is worth to them decides the target. If they do not know the target, ask for margin or lead value; do not invent one.

## 2. Meta learning-phase maths

Official: "This usually occurs after about 50 results in the week after the ad set's last significant edit." Editing during learning resets it (facebook.com/business/help/112167992830700).

Compute (all deterministic):
- weekly = daily x 7
- resultsPerWeek = weekly / targetCost
- dailyNeededPerAdSet = ceil(50 x targetCost / 7)
- adSetsSupported = floor(resultsPerWeek / 50)
- Warn when daily < dailyNeededPerAdSet.

If adSetsSupported is at least 1: keep it to min(adSets, 3) ad sets and let concepts compete inside each. If 0: expect "Learning limited". Options: optimise for an earlier event (add to cart, lead), raise budget to dailyNeededPerAdSet per day, or run one ad set and judge on cost, not learning status.

## 3. Meta plan

- Structure: 1 campaign with the objective matching the goal (Sales for conversions; Leads; Traffic; Awareness; App promotion for installs), broad / Advantage+ audience, Advantage+ placements. 1 testing ad set with 3-6 genuinely different concepts from the Ideas step.
- Fewer ad sets, more concepts inside each.
- Expected results per week: resultsPerWeek at the target cost.
- Read metrics in this order and fix the first weak link: hook rate (3-second views / impressions, video), link CTR, landing-page conversion rate, CPA.
- Refresh: add 2-3 new concepts every 1-2 weeks. Frequency rising together with CPA rising means creative fatigue.
- Delivery matches creative to people: treat each concept as its own audience.

## 4. Google plan

- Structure: Search campaign; tight ad groups by intent theme; 1 RSA with 10-15 distinct headlines per ad group; brand terms in their own campaign.
- Keywords: exact and phrase for high-intent terms first. Broad match only with Smart Bidding and working conversion tracking. Add negatives on day one; review the search-terms report weekly.
- Expected conversions per month = daily x 30 / targetCost.
- Bidding (rule of thumb): if expected conversions per month is 30 or more, Maximize conversions with a target CPA of about the target cost. Otherwise start with Maximize conversions (no target) or Maximize clicks, and add the target CPA after about 30 conversions in 30 days.
- Assets: 4+ sitelinks, 4+ callouts, structured snippets, image assets (1.91:1 and 1:1).
- Read metrics in this order: search-terms quality, impression share lost to budget/rank, CTR, conversion rate, CPA.
- PMax: upload at least one 16:9, one 9:16 and one 1:1 video, or Google auto-generates a weak one.

## 5. Kill and scale rules (rules of thumb, not platform rules)

- **Kill:** pause an ad after 2x the target cost in spend with 0 results, OR when CPA is above 1.5x the target after 3x the target cost in spend.
- **Scale:** raise budget about 20% every 2-3 days on winners. Big jumps and edits count as significant edits and can restart learning.
- **Refresh:** 2-3 new concepts every 1-2 weeks; rising frequency plus rising CPA = fatigue.
- Never edit an ad set during learning without a reason: it resets the count.
- Judge on cost per result when budget is too small to exit learning.

## 6. UTM templates

- Meta (Ad > Tracking > URL parameters; Meta fills the {{...}} dynamic values):
  `utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}&utm_content={{ad.name}}&utm_term={{adset.name}}`
- Google (Campaign settings > Tracking template; keep auto-tagging on), with `<camp>` a slug of the brand or product:
  `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign=<camp>&utm_content={creative}&utm_term={keyword}`

## 7. Google Ads Editor CSV format

Official columns (support.google.com/google-ads/editor/answer/57747).

RSA file, one row per ad, columns in this order:
`Campaign, Ad group, Ad type, Headline 1 ... Headline 15, Description 1 ... Description 4, Path 1, Path 2, Final URL`
- Ad type value: `Responsive search ad`. Campaign name convention: `<Brand> - Search`. Ad group: the product as a short phrase.
- Headline N position columns exist if pinning is needed (avoid pinning).
- Quote any cell containing a comma, quote or newline; double the quotes. Save as UTF-8 (a BOM is fine) so Hindi and rupee signs survive.

Keywords file:
`Campaign, Ad group, Keyword, Criterion Type`
- Criterion Type values: `Exact`, `Phrase`, `Broad`, and `Negative phrase` for negatives.

When the user wants the file, write both CSVs to disk (use the user's chosen folder) and tell them to import via Google Ads Editor (Account > Import > Paste or from file). Run `scripts/ads_lint.py` first so over-limit cells are fixed.

## 8. Pre-launch checklist

1. Conversion tracking live and tested (Meta Pixel + Conversions API; Google tag + enhanced conversions).
2. Optimising for the right event (purchase / lead), with a value where possible.
3. UTM parameters on every URL.
4. Landing page loads fast on mobile and repeats the ad's promise above the fold.
5. Every ad passed Check and fix (no red flags); category rules followed; disclaimers in place and confirmed with a lawyer where regulated.
6. Each concept exported in the placements it needs (minimum kit in platform-specs.md).
7. Google: negative keywords, sitelinks and callouts added; brand terms separated.
8. Budget is enough to exit learning, or the user accepts the trade-off.

## 9. Worked example (uses the numbers from the maths above)

Daily budget 2,000, target cost 400 per result (the app's default example):
- weekly = 14,000; results per week = 35
- needed for learning = ceil(50 x 400 / 7) = 2,858 per day per ad set; 2,000 is below it, so warn
- ad sets supported = floor(35 / 50) = 0, so expect "Learning limited": raise budget to about 2,858/day, optimise for an earlier event, or run one ad set and judge on cost
- kill: 800 spend with 0 results, or CPA above 600 after 1,200 spend
- Google: 2,000 x 30 / 400 = 150 conversions a month, enough for Maximize conversions with a target CPA near 400

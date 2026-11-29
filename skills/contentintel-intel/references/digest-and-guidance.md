# Digest format, distillation and how to turn it into guidance

Contents: 1. The digest item · 2. Ordering and padding · 3. Distilling a digest into guidance · 4. Using the guidance in other work · 5. Freshness

## 1. The digest item
Each finding has: headline (short, specific), what (1-2 sentences: what actually changed or was found), why (1 sentence: why it matters to a creator), action (1 sentence: the concrete thing to do now), impact (high / medium / low), and the source link(s). The app showed the pattern "what changed -> why it matters -> do this now".

## 2. Ordering and padding
- 3-6 items per domain, most important first.
- Only things actually found in search from credible sources (official announcements, reputable industry press, named studies). Recency matters: prefer the last 30 days.
- If little genuinely happened, return fewer items. Never pad. "Nothing material changed in this domain" is a valid result.
- Never invent updates, dates, numbers or names.

## 3. Distilling a digest into guidance
The app compressed each sweep into guidance injected into every tool's prompt. Rules it used:
- Keep only findings that are actionable and likely durable (weeks, not hours). Drop one-off news and speculation. Merge duplicates.
- Output four fields, plain text, each under about 450 characters, empty if nothing genuinely new:
  - thumbnail: 2-4 sentences, current thumbnail best-practice updates
  - title: 2-4 sentences, current title and CTR guidance
  - platform: 2-4 sentences, cross-platform algorithm and posting guidance
  - general: 1-3 sentences, the biggest current shift creators must know
- Date the distillation. Guidance older than about 8 days was treated as stale in the app, and the digest itself was refreshed daily. For a creator making a decision, treat anything older than a few weeks as needing a re-check.

## 4. Using the guidance in other work
- Where current intel conflicts with older platform guidance (for example the figures in `contentintel-platform-iq`), prefer the newer verified item and say you did.
- Route findings: thumbnail items to `contentintel-thumbnail`, title items to `contentintel-title`, platform/algorithm items to `contentintel-platform-iq`, hook and format items to `contentintel-script` and `contentintel-ideas`.
- A finding becomes a recommendation only when its action is something the user can do and its source is solid. Otherwise label it "watch" rather than "do".

## 5. Freshness
- Say when the sweep was run (today's date) and which window it covers.
- The app's research was last edited around June 2026. Treat any platform fact not re-confirmed in this sweep as dated.

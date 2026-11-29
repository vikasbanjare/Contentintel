# A/B testing, comparison method and CTR benchmarks

## Contents
- Comparing 2-3 thumbnails (A/B/C)
- The A/B test plan (one variable at a time)
- CTR benchmarks and diagnosis (with confidence)
- The automatic measurements a tool can add (optional)

## Comparing 2-3 thumbnails (A/B/C)
1. Ground each one first (what is actually visible). If you can see only some of them, score only those; do not guess and do not pick a winner from descriptions you do not have.
2. Score EACH on the seven dimensions, then compare dimension by dimension.
3. Name a single winner (A, B or C) with ONE specific reason. Judge the execution you can see: text legibility, face and expression, contrast, focal clarity. A worse-executed "improved" version can legitimately lose to a cleaner original. Never favour a version because it is labelled the upgrade or comes later.
4. If the versions are genuinely tied, say "tie" and name the dimension where they differ most, then suggest the one-variable test that would break the tie.
5. All versions are for the SAME video; if a title is given, check each against it.

## The A/B test plan (end every single-thumbnail review with one)
2-3 concrete variants, ONE variable at a time, each with a one-line hypothesis. Isolate one variable per variant: face vs no face, expression A vs B, text left vs text right, one headline wording vs another, accent colour A vs B. Keep every other element identical so the winner is attributable. Base the variants on the user's ACTUAL thumbnail: never introduce niche devices, brands, people or colours that are not already there.

Example shape:
- Variant 1: same image, headline swapped from "[current words]" to "[specific alternative]". Hypothesis: a concrete number earns more clicks than a vague claim.
- Variant 2: same image, expression changed to [specific]. Hypothesis: a stronger emotion lifts CTR.
- Variant 3 (optional): same image, accent colour from X to Y. Hypothesis: higher contrast against the feed.
If the platform offers native thumbnail testing and the user has access (not covered by the source, so check rather than assert), suggest it; otherwise suggest swapping one at a time and comparing impressions CTR over a comparable window. Tell the user that small channels need enough impressions for a result to mean anything.

## CTR benchmarks and diagnosis
These come from the research files' platform notes. They are practitioner-level numbers; the source does not cite a study, so say "commonly cited" and do not present them as guarantees.
- YouTube CTR (thumbnail + title drives initial distribution): about 4-6% average, 7%+ excellent (labelled "2025-2026 confirmed data" in the source; unverified here). A solid CTR for small channels is described as 4-6%.
- CTR x average view duration is the core ranking pair for long-form.
- Diagnosis rules: Low CTR (under 2%) means a thumbnail or title problem, so A/B test both. Low AVD (under 30%) means a hook or pacing problem (hand off to `contentintel-script`). A thumbnail that over-promises raises CTR but hurts retention, so check promise-match.
- Paid-ad CTR benchmarks (above 1.49% great, 1.0-1.49% good, 0.72-0.99% below average, under 0.72% poor) belong to ads, not thumbnails; use `contentintel-ads` for those.

## Automatic measurements (optional, if the user can supply them)
If numbers are available (from an image tool or a colour picker), use them honestly instead of guessing: contrast, brightness, saturation and face size. The app used: face counts as "big" at roughly 18% of the frame or more (the formula above recommends 30%+ for the strongest effect, so treat 18% as a minimum); contrast low/brightness too dark/saturation too muted or too hot were flagged as fixable issues. Never invent these numbers when you cannot measure them.

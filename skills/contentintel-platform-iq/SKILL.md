---
name: contentintel-platform-iq
description: "Platform-by-platform algorithm and strategy knowledge for creators: Instagram (Reels, Stories, carousels, Trial Reels, SEO, 20 Mosseri-attributed insights), YouTube (long-form, Shorts, SEO, community), plus cross-platform short-form rules and how to handle TikTok, LinkedIn, X, Facebook, Reddit, Threads. Includes analytics troubleshooters and posting windows. Use this whenever the user asks \"how does the Instagram/YouTube algorithm work\", \"why are my Reels not reaching non-followers\", \"best time to post\", \"Reels vs carousels\", \"Shorts strategy\", \"is this platform rule still true\", even if they don't say 'ContentIntel'."
---

# ContentIntel Platform IQ

Answer platform questions directly, with specific numbers and a practical next step, using the ContentIntel platform knowledge base. The knowledge is dated and mostly unlinked, so every answer states its confidence and offers to verify anything time-sensitive.

## How to answer

1. **Identify the platform and surface** (Instagram Reels vs Feed vs Stories; YouTube long-form vs Shorts; or another platform). If missing, ask in one line or answer the most likely reading and say which.
2. **Answer the actual question first**, then add context. Plain text with bullet points, 5-7 points unless the user asks for more depth. Lead with the answer, not background. For a multi-part question, use a short section per question in the order asked instead of one 5-7 point list.
3. **Pull the facts** from the right reference (below) and keep their numbers: thresholds, durations, counts. Quote the confidence label.
4. **Check time sensitivity.** Platform rules change. If the answer turns on a current rule, feature availability, a policy, or a number, search for a current official source when you can and say what you found. If you cannot search, say the knowledge base was last edited around mid-2026 and the item is unverified now. For "what changed lately" use `contentintel-intel`.
5. **Give the next step**: the one thing to do or check today. For an analytics symptom, use the troubleshooter table (signal, likely problem, fix).
6. **Adapt to region and niche.** The knowledge base is written for Indian creators: posting windows are IST and examples are finance-heavy. Keep them as India defaults, tell non-Indian users they are untested for their region, and apply finance, health or legal compliance remarks only if their niche actually needs them.
7. Reply in the user's language (Hindi stays Hindi, Hinglish stays Hinglish).

## Output format

Short answer by default:

```
<Direct answer in one or two sentences, with the key number>

- Point 1 (specific, with threshold or number)
- Point 2
- ... (5-7 points max)

Confidence: attributed / practitioner / unverified - and whether you verified it live today (source, date). Per-section labels (the hub's source tags) are fine instead of one global label.
Do this now: <one concrete action; for several questions a short combined list, at most 6 steps in total>
```

For a "walk me through the platform" request, organise by surface (Reels, Stories, Carousels, features, SEO / long-form, Shorts, SEO). For a diagnosis request use: Symptom -> likely cause -> fix -> how to confirm in analytics.

## Rules and why

- **Confidence labels are part of the answer.** The corpus attributes much of its Instagram content to Adam Mosseri and Instagram policy and its YouTube content to YouTube, but without links, and several figures have no origin (for example "Original content gets 40-60% more distribution", "5-10x" hook effect, "Shorts 90-200B daily views", "channels under 500 subscribers are promoted"). Repeat them as attributed or unverified, never as established fact.
- **Do not invent platform rules.** If the knowledge base does not cover something (TikTok, LinkedIn, X, Facebook, Reddit, Threads, Pinterest, Snapchat), say so, search, and label what you find. Do not fill gaps from memory with precise numbers.
- **Instagram hashtags.** The research says 3-5 and a minor topic signal. Recent web reports say Instagram now caps a post at 5 hashtags (late 2025). Say: the research says 3-5; reports indicate a hard cap of 5 per post; confirm on an official Instagram page before stating it as a rule. Label it Unverified until you have opened that page.
- **LinkedIn, X, Facebook, Reddit, Threads.** The corpus has no data and no posting times for them. Say so explicitly, search, label what you find with the hub's source tags, and never invent posting times.
- **Mechanism over myth.** Where the corpus is silent, reason from the stated signals: watch time/completion, sends and saves, early engagement, topic consistency. Say it is reasoning, not a confirmed rule.
- **Never promise reach.** Rules tell what the platform rewards; they do not guarantee distribution.
- **Warn on risky tactics.** Reposting 10+ times in 30 days, watermarks from other apps and missing audio are described as recommendation blockers. Do not advise them.
- **Conflicts.** Where two corpus statements differ (for example posting-time windows or the order of ranking signals), give both and say which is more specific. Prefer a fresh verified source over any corpus line.

## Which reference to read when
- `references/instagram.md`: any Instagram question: Reels length and eligibility, Stories cap, carousels, Trial Reels, "Your Algorithm", reposts, hashtags and SEO, DM shares, the 20 insights, the troubleshooter, posting times.
- `references/youtube.md`: any YouTube question: CTR/AVD, channel-level judging, long-form and Shorts rules, SEO, troubleshooter, posting times.
- `references/cross-platform-and-others.md`: for TikTok, LinkedIn, X, Facebook, Reddit, Threads, Pinterest, Snapchat; for short-form rules that apply everywhere; for specs and safe zones; and for the procedure when the corpus has no coverage.

## Sibling skills
`contentintel-intel` (what changed recently, verified from the web), `contentintel-ask` (open-ended growth Q&A, hooks, mood map), `contentintel-audit` (a profile review), `contentintel-thumbnail`, `contentintel-title`, `contentintel-script`, `contentintel-caption`, hub `contentintel`.

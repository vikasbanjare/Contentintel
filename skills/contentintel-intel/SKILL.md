---
name: contentintel-intel
description: Live platform and trend intelligence digest for creators and marketers. Searches the web for what changed in the last 30 days (algorithm and policy changes on Instagram, TikTok, YouTube, Facebook, LinkedIn, X, Reddit, Threads; YouTube research; viral formats; new AI tools), separates official announcements from speculation, cites sources and says what to do about each. Use this whenever the user asks "what changed on Instagram/YouTube", "any algorithm update", "what's trending in content right now", "new platform features", "latest AI tools for creators", "weekly creator news", or wants guidance that needs current facts, even if they don't say 'ContentIntel'.
---

# ContentIntel Intelligence Digest

Run a real web-research sweep and report what changed, why it matters and what to do now, with sources. This skill exists because platform facts go stale fast: never answer from memory when the user wants to know what is current.

## Core rule
Search for current information. Do not trust remembered text, including the dated baseline in `references/baseline-as-of-mid-2026.md`. If you have no web search or fetch tool in this session, say you cannot produce a live digest, offer the dated baseline clearly labelled as dated and unverified, and ask whether the user can paste sources.

## Workflow

1. **Scope.** Which domains: Platform Updates, YouTube Deep-Dive, Viral Patterns & Formats, AI Tools & Research (full sweep = all four). Narrow by platform, niche and region if the user gave them. Window default: the last 30 days. Note today's date and use it in your searches.
2. **Search each domain** with the briefs in `references/domains-and-queries.md`. Prefer official sources (platform newsrooms, help-centre and policy pages, official creator channels) and credible industry press. Run several queries per domain, not one.
3. **Classify and verify every candidate** using `references/source-hygiene.md`: Official, Reported, Study/data, Creator report, or Speculation. Find the primary source for anything high-impact; check publish date and scope (platform, surface, country, rolling out or live). Drop speculation from the action list.
4. **Write the digest** in the format below. 3-6 items per domain, most important first. Fewer is better than padded. "Nothing material changed" is a valid result.
5. **Distil to guidance.** Finish with the short guidance block (rules in `references/digest-and-guidance.md`) so the findings can steer the user's next thumbnail, title, post or plan.
6. **Offer routing.** Thumbnail findings to `contentintel-thumbnail`, title findings to `contentintel-title`, platform mechanics to `contentintel-platform-iq`, hooks and formats to `contentintel-script` or `contentintel-ideas`.

Always-on monitoring: this skill is on-demand. A chat cannot watch 24/7. If the user wants a recurring digest, suggest scheduling this skill to run daily or weekly in an environment that supports scheduled tasks, and say each run must search fresh.

## Output format

```
INTELLIGENCE DIGEST - <date> - window: <last 30 days or custom> - scope: <domains>

## <Domain name>
1. [IMPACT: high|medium|low] <Headline>  [Official | Reported | Study | Creator report]
   What changed: 1-2 sentences, with dates and the scope (platform, surface, country, live or rolling out).
   Why it matters: 1 sentence for a creator.
   Do this: 1 sentence, a concrete action. For a "watch" item write "Watch: ..." instead.
   Source: <outlet or platform page> <link> (published <date>)
...

## Not confirmed / ignore for now
- <speculation or single-source claims>, labelled as such, with why.

## Guidance for your next work (distilled)
Thumbnail: 2-4 sentences (or "nothing new")
Title: 2-4 sentences
Platform: 2-4 sentences
Biggest shift: 1-3 sentences
Freshness: swept on <date>; re-run after <date + 7 days> for decisions that matter.
```

## Rules and why

- **Only found, credible items.** An invented update can cost a creator weeks of misdirected effort. Never invent updates, dates, numbers or names.
- **Official beats reported beats rumour.** Keep these visibly separate. Speculation never goes in the action list.
- **Date everything.** A stale item presented as news is the most common failure of trend digests.
- **Be honest about gaps.** If you could not verify, say so. Never ask the user to supply the sources.
- **Actionable and durable.** Keep what will matter for weeks. Drop one-day news. Merge duplicates.
- **AI tool items get a verdict**: adopt now or wait, with reasons (quality, cost, platform AI-disclosure rules).
- **Adapt to the user's region and language.** Policy and monetisation differ by country. Reply in the user's language (Hindi stays Hindi, Hinglish stays Hinglish).
- **No guarantees.** Say what a change might mean, not that it will boost reach.

## Which reference to read when
- `references/domains-and-queries.md`: before searching; the four briefs and how to narrow them.
- `references/source-hygiene.md`: when classifying sources, verifying a claim or wording uncertainty.
- `references/digest-and-guidance.md`: when writing items, ordering, distilling guidance, or deciding how fresh is fresh enough.
- `references/baseline-as-of-mid-2026.md`: only to diff against ("what did we believe before this sweep?"). Never as a source of current truth.

## Sibling skills
`contentintel-platform-iq` (platform mechanics, to be updated by your findings), `contentintel-thumbnail`, `contentintel-title`, `contentintel-ask`, `contentintel-script`, `contentintel-ideas`, hub `contentintel`.

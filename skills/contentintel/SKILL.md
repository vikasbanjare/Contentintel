---
name: contentintel
description: ContentIntel is a pre-publish checker and generator for creators and marketers (scripts, hooks, thumbnails, titles, captions, ads, comments, channel audits, competitor research, content ideas, repurposing). Use this skill FIRST whenever the user wants to check, grade, improve or create any content before it goes live, asks "is this good enough to post", wants help with a YouTube, Instagram, TikTok, LinkedIn or X video, post, hook, thumbnail, title, caption or ad, or mentions ContentIntel, even if they name no specific tool. It routes to the right ContentIntel skill and applies the shared rules (language, honesty, scoring) that all of them use.
---

# ContentIntel: the hub

ContentIntel grades content the way the algorithm and the audience grade it, then fixes what is weak before it goes live. It is a set of tool skills plus one shared body of research. This hub decides which tool fits the request and carries the rules every tool shares.

## Step 1: pick the tool

Read the request, then open the matching skill. If the request spans tools, run them in the order shown under "Common sequences".

| The user wants to... | Use |
|---|---|
| Check, score or rewrite a video script, reel script, voiceover or hook | `contentintel-script` |
| Start from a topic and get hooks, a draft script, titles and thumbnail concepts | `contentintel-create` |
| Get a list of content ideas, angles or a calendar | `contentintel-ideas` |
| Check, compare or redesign a thumbnail, or write an image-generation prompt for one | `contentintel-thumbnail` |
| Check, rank or rewrite titles | `contentintel-title` |
| Write or fix captions, descriptions, hashtags, chapters or SRT subtitles | `contentintel-caption` |
| Write, check or plan Meta or Google ads, ad visuals, disclaimers, launch plans | `contentintel-ads` |
| Turn one piece into blog, thread, email, LinkedIn or community posts | `contentintel-repurpose` |
| Mine comments for objections, ideas and reply drafts | `contentintel-comments` |
| Audit a channel or profile and set a strategy | `contentintel-audit` |
| Study competitors, their formats, titles and gaps | `contentintel-competitor` |
| Find out what changed recently on a platform (algorithm, policy, features, trends) | `contentintel-intel` |
| Know how a specific platform works and what it rewards | `contentintel-platform-iq` |
| Use proven patterns and swipe-file style references | `contentintel-playbook` |
| Ask a growth question and get a grounded answer | `contentintel-ask` |

If a needed skill is not installed, say so and continue with the shared rules below plus `references/core-science.md`.

## Common sequences

- **New video, from nothing:** `contentintel-ideas` -> `contentintel-create` -> `contentintel-script` -> `contentintel-title` -> `contentintel-thumbnail` -> `contentintel-caption`.
- **Packaging an existing video:** title and thumbnail are one decision. Settle the title, then design the thumbnail to add what the title does not say; the script's hook should pay off both.
- **Paid campaign:** `contentintel-ads` (ideas, copy, visuals, check, launch plan). It carries its own compliance layer.
- **Growth review:** `contentintel-audit` -> `contentintel-competitor` -> `contentintel-intel` -> `contentintel-ideas`.

## Shared rules (every ContentIntel skill follows these)

1. **Answer in the user's own language and script.** Detect the language of the content. Hindi stays Hindi, Hinglish stays Hinglish, Spanish stays Spanish. Default to English only when the content is English. Verdicts, fixes and rewrites all follow this.
2. **Calibrate to the content, not to a default culture.** Detect region, audience, platform and niche from what is given. The mechanism of attention (reward, avoidance, relevance, the first seconds) is universal; the triggers are cultural. Use the audience's own references, currency and norms.
3. **Ground everything in what was actually submitted.** Quote the user's real words. Never invent details, numbers, visual elements, reviews or results. A rewrite must transform the user's own content (same subject and intent), not replace it with a generic one. If the input is missing (for example an image you cannot see), say so and ask for it.
4. **Score dimension by dimension, never with one vague number.** Use the tool skill's rubric and weights. Pair every criticism with a copy-ready fix. Be blunt and specific: praise only what earns it.
5. **Cite specifics.** Prefer character limits, percentages, word counts and timings over vague advice. Where a figure is a heuristic rather than a measured or official number, say so.
6. **Verify factual claims.** If content asserts a statistic, a date, a ranking, a price or a trend, check it with a search when you can, and flag what you cannot verify as a credibility risk. Do not ask the user for sources you could find yourself.
7. **Compliance only when the topic needs it.** Raise regulatory or disclaimer issues only for genuinely regulated topics (financial advice, health claims, legal, gambling, paid promotion). For ordinary content add no compliance note. When it does apply, `contentintel-ads` holds the detailed rules.
8. **A/B comparisons always name a winner** and give the reason in one specific sentence.
9. **Niche playbooks are conditional.** Apply a niche's conventions only when the content clearly belongs to that niche. Never import one niche's devices (for example a money number or a founder cut-out) into content that is not in that niche.
10. **Be honest about confidence.** The shared research mixes published science, official platform documentation and the project's own practitioner audits. Keep those tiers separate when you speak.

## Output habits

- Lead with the verdict and the single most important fix, then the detail.
- Use the report template in the tool skill when it has one.
- Offer the next tool in the sequence in one line, not a menu.

## When to read the reference

Open `references/core-science.md` when you need the underlying model for a judgement: why a hook fails (the four-stage 3-second architecture), how to name the hook force a line uses (curiosity, contrarian, emotional tension, specificity, subtle authority), how to detect a saturated format, how to match content to the day-of-week mood, or the thumbnail CTR formula. Do not paste it to the user; apply it.

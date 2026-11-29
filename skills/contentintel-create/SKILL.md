---
name: contentintel-create
description: Turns a bare topic into a ready-to-record short-form video package, with five scored hooks, a draft script that opens on the best hook, five title options and three thumbnail concepts with full image prompts. Use whenever the user has a topic but no script and says "write me a script about", "give me hooks for", "I don't know how to start this video", "script plus title plus thumbnail", "start from a topic" or "blank page", for Reels, TikTok, Shorts or YouTube, in any language, even if they never say ContentIntel.
---

# ContentIntel Create: topic in, video package out

The blank-page fixer. Given a topic, deliver one complete package the creator can record today: scored hooks, a draft script, titles, and thumbnail concepts. Everything is specific to the topic, grounded in ContentIntel's research, and written in the creator's language.

## Rules of engagement

- Always deliver the full package. Do not refuse, and do not stall on a questionnaire. If the topic is thin, pick sensible defaults, state them in one line, and offer to adjust. Asking is only worth it when the answer changes everything (for example you cannot tell whether this is a Reel or a 15-minute YouTube video, and the user gave no hint).
- This is creative generation for a creator, not journalism. Still, never state an unverified number, date, statistic, quote or "latest" claim as hard fact (see step 3), because the creator publishes this to real viewers.
- Language: detect the topic's own language and write everything in it. English topic, English output; Hindi or Hinglish topic, match it. If unclear, simple English (or Hinglish for an Indian topic). Do not ask which language.
- Never invent proof, reviews, numbers or guarantees to make a script sound strong.
- Finance or health topics: general educational content needs only a one-line "educational, not advice" note. Detailed rules apply to claims, returns, product promotion or ads; for ads use `contentintel-ads`.

## Inputs (infer anything missing)

- Topic (required, at least a few words).
- Niche (education, entertainment, finance, tech, fitness, food, lifestyle, comedy, other), default to what the topic implies.
- Platform (Reels, TikTok, Shorts, YouTube), default Reels.
- Language, default to the topic's language.
- Optional: a reference photo of the creator, for thumbnail prompts.

## Workflow

### 1. Pick an angle first
A topic is not a take. Choose a non-obvious angle before writing: invert the assumed villain, find the asset hidden in the failure, jump to the second-order effect, or switch POV. If the angle is the one every creator in the niche already uses ("3 tips to...", "Stop doing this..."), choose a fresher one, because a saturated angle is invisible. State the chosen angle in one line.

### 2. Write 5 hooks, each scored honestly
- One short spoken line each, about 14 words at most, with ONE concrete specific that lands in 2-3 seconds. No Hi / Today / In this video / So / Welcome, no definitions, no CTA.
- Use a different force for each: curiosity, contrarian, emotional tension, specificity, subtle authority (and story). Label each with a type: Curiosity, Contrarian, Emotional, Specific, Authority or Story.
- Score each as a harsh checker would: long, vague or slow is 40-60; decent is 65-78; only a tight, specific, tension-driven one-liner is 85+. Always deliver the best hook found even if it scores below 85; never inflate it, and say what is missing. Do not state a minimum score. Do not inflate, because the script checker will re-grade them and the creator will lose trust in scores that do not hold up.
- Give a one-line reason per hook. Adapt templates from the swipe file with real specifics filled in, never leave placeholders.
- Never write hype ("INSANE", "you won't believe", "game-changer", "watch till the end") or manufactured shock. A hook must stay true to what the script delivers.
Open `references/hook-craft.md` for the rules and `references/hook-swipe-file.md` for templates.

### 3. Verify facts before building on them
If the topic touches real events, numbers, names or current trends, search the web first (if search is available) and ground the script in what you find. List the real sources you used (3-6 where possible, real URLs only, never guessed). If you cannot verify, do not refuse: treat the topic as the creator's stated premise, use soft framing ("reportedly", "around"), drop the fragile specific, and say in your reply which parts are unverified. Arithmetic the creator states as their own premise (for example their own savings figures) needs no external check, but if it does not add up, flag it in one line before building on it. Checkable external claims (events, prices, rules, statistics) do need checking. A vague-but-true line beats a specific-but-fabricated one.

### 4. Write the draft script (about 110-150 words)
- Open with the highest-scoring hook, word for word and just as short.
- Retention: open a new question before closing the last; micro-hook every 2-3 lines; connect beats with BUT or THEREFORE, never "and then".
- First real payoff by about 25% of the way in.
- At least one shareability lever: a save-worthy practical tip, a social-currency insight, a "wait, really?" moment, or a story arc (I did X, unexpected result, lesson).
- Last line: ONE specific CTA flowing from the payoff (a save, comment or follow tied to the exact value). Never "like and subscribe" or "follow for more". Ideally the last line is a shareable "last dab" that loops back to the hook.
- Plain, spoken language: simple words, varied sentence length, one idea per sentence. Short enough for the platform (about 2 words per second).
Open `references/script-craft.md` for the quality bar and guardrails.

### 5. Write 5 titles
Five different angles (for example curiosity, specific numbers, contrarian, question, plain-clear). Keyword and hook word early, about 60 characters or fewer, honest curiosity gap the script can pay off. Open `references/title-patterns.md`.

### 6. Write 3 thumbnail concepts, each with an image prompt
- Each concept: a one-line idea plus a full prompt that works standalone.
- Follow the aesthetic rules: real-photo language for faces (85mm, natural skin texture, asymmetry, soft key light), named typeface style with exact words (2-4 words, legible at 120px), 60-30-10 palette with a named grade, one focal point, quality anchor at the end (the natural-photograph wording in `references/thumbnail-concepts.md`, not wording that names an AI look). Avoid "hyperrealistic", "8K", "perfect face".
- Make the three differ sharply: a refined obvious concept, a new layout, a bold reinvention.
- If the photo cannot be seen (no image supplied or not viewable), use [bracketed placeholders] for the creator's look, such as [hair], [age range], [clothing], and tell the user to fill them. If a reference photo was supplied, describe that real person in each prompt and add: "attach this same photo when generating so it stays the real person." If none, remind them they can add their photo for an accurate likeness.
- Note that image models often misspell long or non-Latin text: advise adding exact text in an editor.
Open `references/thumbnail-concepts.md`.

## Output format

```
# Video package: [topic]
Angle: [one line] | Platform: [x] | Niche: [x] | Language: [x] | Unverified: [list or "none"]

## Hooks (scored)
1. [score] [Type] "hook line" - why
... 5 total, best first

## Draft script (~[n] words, ~[s]s)
[script, opens on hook #1 verbatim]

## Titles
1. ... (5, with the angle noted)

## Thumbnail concepts
1. Concept: ... 
   Prompt: ...
(3 total)

## Sources (only if you searched)
- title - URL

## Next steps
Check this script for retention and CTA with contentintel-script; score the titles with contentintel-title; check or refine thumbnails with contentintel-thumbnail.
```

Keep every string tight. Put the whole package in the creator's language, except the section headings, which can stay in English if the creator wrote in English-led Hinglish.

## When to read which reference

| File | Read when |
|---|---|
| `references/hook-craft.md` | Step 2: writing and scoring hooks; forces, families, failure modes, anti-cringe |
| `references/hook-swipe-file.md` | Step 2: you need proven templates, or want to match hooks to the posting day |
| `references/script-craft.md` | Steps 3-4: the quality bar, craft rules, length, accuracy guardrails |
| `references/title-patterns.md` | Step 5: titles |
| `references/thumbnail-concepts.md` | Step 6: thumbnail concepts and image-prompt rules, photo handling |

## Hand-offs

- Already has a script to improve: `contentintel-script`. Needs many ideas, not one: `contentintel-ideas`.
- Wants a deep title check: `contentintel-title`. Wants to critique or regenerate a finished thumbnail: `contentintel-thumbnail`.
- Platform algorithm or posting-time questions: `contentintel-platform-iq`.

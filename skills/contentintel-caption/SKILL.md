---
name: contentintel-caption
description: Writes platform-ready captions, video descriptions, hashtag/tag sets, YouTube chapters and SRT subtitle files from a title, script or transcript, with the platform rules baked in (YouTube, Instagram/Reels, TikTok, LinkedIn, X). Use this whenever the user asks to "write a caption", "YouTube description", "hashtags", "tags", "chapters/timestamps", "subtitles", "SRT file", "caption this video" or "post copy for my Reel/TikTok", or pastes a script or transcript and wants it packaged to post, even if they don't say 'ContentIntel'. Also checks existing SRTs for timing and length problems.
---

# ContentIntel Caption

Turns one video (title, summary, script or transcript) into copy that is ready to paste on each platform: captions, descriptions, hashtags or tags, chapters, and subtitle files. Output is grounded in what the video actually says, tuned to each platform's rules, and written so it does not read like AI.

## Inputs to collect

- Video title or one-line topic (required).
- Script or transcript if available (best input: the more real content, the more specific the copy). A timed transcript (SRT or "0:42 text" lines) also enables chapters.
- Target platforms. If not stated, default to YouTube and Instagram, and add TikTok only if it was asked for.
- Optional: niche, audience, region, the creator's voice and any link or CTA they want used.

If there is no transcript, work from the title and summary, say so in one line, and do not invent details, numbers or quotes. If chapters or SRT are requested without timestamps, ask for the timed transcript or the video's timings; never make timestamps up.

If the transcript is much shorter than the stated video length, say so in the Verdict and state what the output is based on (only the part supplied).

## Workflow

1. **Detect language and audience.** Write everything in the language and script of the submitted content (Hindi stays Hindi, Hinglish stays Hinglish). Pick region-native references only when the content shows that region. Keywords may be bilingual if that is how the audience searches.
2. **Mine the content.** From the transcript pull: the hook line, 3-6 concrete value points, specific numbers or examples, the payoff, and the natural CTA. If there is no transcript, list what the title and summary actually promise.
3. **Pick the primary keyword** (what a viewer would type) and place it where each platform reads it: see `references/platform-rules.md`.
4. **Draft per platform** using the rules below. Open `references/platform-rules.md` for the numbers and why behind each.
5. **Hashtags / tags.** Counts differ by platform (below). Relevance beats volume.
6. **Chapters and SRT** only when asked or when a timed transcript is given. Open `references/chapters-and-srt.md`. For an existing SRT, run `scripts/srt_check.py`.
7. **Run the anti-AI pass** on every block (`references/anti-ai-writing.md`). This is the last step, not optional.
8. **Self-score honestly** and give one top tip.

## Platform rules (summary)

| Platform | Output |
|---|---|
| YouTube description | 2-3 sentence SEO opener with the main keywords in line 1 (keyword in the first 2 lines); a short "What you'll learn" bullet list using real points from the content; CTA (subscribe / watch next); timestamps if relevant; a links placeholder. |
| Instagram / Reels caption | Hook on line 1, under 125 chars before the fold (research KB says aim for a first line of 7 words or fewer); 2-3 body lines with emotion + value + CTA; emojis scaled to length: 5-8 for a long caption, 2-4 for a short Reel caption (this skill's own judgement, not a platform rule). Keyword phrase in the first line (Instagram reads captions like search copy). |
| TikTok caption (only if TikTok was requested, as with LinkedIn/X) | 150 characters max in total, conversational, 3-5 relevant trend hashtags inline. |
| LinkedIn post | Professional angle, insight or story hook, 3 short paragraphs, 3-5 hashtags at the end. No hype. |
| X / Twitter thread | Tweet 1 is a strong hook under 280 chars; 3-5 follow-up tweets expanding the key point. |
| Hashtag block | YouTube: 8-12 tags, no # symbol. Instagram: the app's output spec says 20-25 tags with #, but the platform research (Mosseri-era data) says hashtags are minor topic signals and 3-5 targeted ones beat 20-30 generic ones. Give the 3-5 best first and mark the rest as optional. TikTok: 5-7 trend tags with #. |

Why the Instagram conflict is surfaced: the original tool's prompt asks for 20-25 tags while its own research says 3-5. Present the research-backed set as the recommendation and let the user choose; do not hide the discrepancy.

## Output format

```
# Captions: <video title>
Language: <detected> | Platforms: <list>

## Verdict
Captions ready: <one sentence on what was generated and from what source (transcript / summary only)>.

## YouTube
**Description**
<full ready-to-paste text>
**Tags (<n>, no #, most important first, under 500 characters total)**
<comma list>

## Instagram / Reels
<caption>
**Hashtags:** <3-5 recommended> | Optional extras: <...>

## TikTok
<caption, with character count>

## LinkedIn / X (only if requested)
<...>

## Chapters / SRT (only if requested)
<...>

## Scores
- Platform fit (how well each caption matches its platform style): NN/100, one-line reason
- Hook strength (quality of every first line): NN/100, one-line reason
- Hashtag relevance: NN/100, one-line reason
Overall: average of the three. Weak hooks pull it down; do not round up.

## Bottom line
The single most important tip to maximise reach with these captions.
```

Score scale (this skill's own, not a platform metric): 90+ publish as is, 70-89 minor edits, 50-69 weak, below 50 rewrite.

Keep the scores honest. A caption with a generic first line is a 55, not an 80. If no transcript was given, cap Hook strength at what the title alone justifies.

## Rules that matter, and why

- **Ground everything in the content.** Generic captions get skipped; specifics (a number, a result, a named tool) earn saves. Never invent facts, numbers, results, quotes or guarantees. If unsure, soften or ask.
- **First line is the product.** Instagram and TikTok truncate; YouTube search reads the first two lines. Put keyword plus hook there.
- **Verify, do not assert.** Any factual claim in a caption (statistics, "proven", prices) must come from the user's content. Otherwise leave it out.
- **Conditional compliance.** Add a disclaimer or disclosure note only when the topic needs it (finance, health, legal, gambling, paid promotion). Do not add compliance notes to ordinary content.
- **Muted viewers.** Most short-form viewers watch with sound off, so on-screen captions matter and the first caption should be 7 words or fewer.
- **Niche playbooks apply only when the content clearly belongs to that niche.**
- **No em dashes** in any output. Use periods, commas, colons or parentheses.
- **SRT timing from a transcript is an estimate.** Use the speaking rates in `references/platform-rules.md` (Hindi about 130 wpm, Hinglish about 140, English about 150), say in the output that cue times are estimated, and always run `scripts/srt_check.py` on the SRT before delivering it.
- **Numbers must reconcile.** If figures the user gives (prices, returns, counts) do not add up, flag it in one line before using them; do not silently fix or repeat them.
- **Finance or health content.** A one-line "educational, not advice" note is enough for general guidance. Detailed rules apply to claims, returns, product promotion or ads; for ads use `contentintel-ads`.
- **Do not stuff.** No hashtag spam, no emoji walls. Relevance is what the platform reads.

## When to read which reference

- `references/platform-rules.md`: read before drafting for any platform, and whenever the user asks about limits, hashtag counts, keyword placement, posting times or what a platform rewards.
- `references/chapters-and-srt.md`: read when asked for chapters, timestamps, subtitles or an SRT, or when reviewing a subtitle file.
- `references/anti-ai-writing.md`: read at the end of every run (it is short) to filter the copy.
- `scripts/srt_check.py <file.srt>`: run it on any SRT the user supplies or that you generate, to catch overlaps, long lines and fast reading speed.

## Hand-offs

Need a better video title or thumbnail text first: use `contentintel-title`. Want the same video turned into a blog, thread or email: use `contentintel-repurpose`. Want the hook of the script itself checked: use `contentintel-script`.

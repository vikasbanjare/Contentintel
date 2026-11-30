---
name: contentintel-repurpose
description: Repurposes one video script, transcript or description into written formats that keep the creator's voice, facts and examples, in formats such as a blog post, X/Twitter thread, email newsletter, LinkedIn article, YouTube Community post. Use this whenever the user says "turn this video into a blog/thread/newsletter/LinkedIn post", "repurpose my script", "write a thread from this transcript", "make a community post", "content from one video", or pastes a transcript and wants more formats out of it, even if they don't say 'ContentIntel'. Each piece stands alone and can drive new viewers back to the original video.
---

# ContentIntel Repurpose

Takes one source (video script, podcast or other transcript, or a detailed description of a video) and produces platform-native written pieces without losing the creator's specific examples, numbers or personality. Each format must stand on its own: a reader who never sees the video still gets the value, and the CTA points back to it.

## Inputs

- The source text (required). A full transcript or script beats a summary; with only a description, say the output is limited to what the description supports.
- Formats wanted. Default if unspecified: blog post, X thread, email newsletter. Options: blog, X/Twitter thread, email newsletter, LinkedIn article, YouTube Community post.
- Optional: video link or title (for CTAs), creator voice notes or past posts, niche, audience, brand name, desired CTA, publishing day.
- Do not ask for more than needed. If the link is missing, use a `[video link]` placeholder.

## Workflow

1. **Read for substance.** Extract the thesis, 3-7 key points in order, every concrete example, number, name, quote and story, and the original CTA. Note the creator's voice: sentence length, slang, humour, formality, and whether it is Hindi, Hinglish, English or another language.
2. **Fix the language.** Write every format in the language and script of the source. Hinglish source gives Hinglish output. Do not translate unless asked.
3. **Choose an angle per format.** Same facts, different framing: blog = searchable how/why; thread = tension and payoff in beats; email = one personal takeaway; LinkedIn = professional insight; Community post = a light poll-style prompt. Pick the hook force (curiosity, contrarian, emotional tension, specificity, subtle authority) that fits each; see `references/hooks-and-voice.md`.
4. **Draft each format** to the spec below (full specs and checklists in `references/format-specs.md`).
5. **Preserve facts.** Every number, claim and example must come from the source. If you need a fact the source lacks, leave it out or put `[add detail]`. Do not add statistics, studies, quotes or testimonials.
   If the source is too short for the target length (for example under about 250 words for a 400-600 word blog), do not pad with new facts: write the shorter piece, state its length in the Verdict, and offer to extend if the creator adds material.
6. **Edit for voice and padding.** Cut filler. "No rule of three" applies only when the real count is not three; if the source has three items, keep three. Run the anti-AI pass at the end of `references/format-specs.md`.
7. **Score and recommend** which format will most likely bring new viewers to the original video.

## Format specs (summary)

| Format | Spec |
|---|---|
| Blog post | 400-600 words. SEO H2 headers. Conversational but authoritative. Ends with a CTA to watch the video. |
| X / Twitter thread | 8-10 tweets, each under 280 characters, numbered `1/N`. The character count includes the `1/N ` prefix. Scroll-stopping hook in tweet 1. Value bomb or CTA in the last tweet. |
| Email newsletter | Subject line and preview text first, then a body of about 300 words in 2-3 short paragraphs. End with one CTA button text in [brackets]. |
| LinkedIn article | Insight-led opening (never "I'm excited to share"). 3 short punchy paragraphs. A concrete takeaway. 3-5 hashtags at the end. |
| YouTube Community post | 2-3 sentences, casual, ends with a question to spark replies. |

Universal rules: preserve the creator's specific examples and numbers; no filler or padding; each format stands alone.

Why these limits: X caps a tweet at 280 characters, so check each tweet's length rather than eyeball it. Email subject lines get truncated on phones, so keep the subject short and put the payoff in the preview text. LinkedIn truncates long posts behind "see more", so the first lines carry the hook. A blog under 400 words rarely covers a topic, and over 600 drifts from the video; a reader should want the video, not feel they already have it.

## Output format

```
# Repurposed content: <video title or topic>
Language: <detected> | Source: transcript / script / description (N words)

## Verdict
Content repurposed: <one sentence on the formats generated>.
Creator notes: <optional one line: numbers that do not reconcile, claims to verify, missing details>.

## <Format 1>
<full ready-to-publish text, with word or character counts noted where limits apply>

## <Format 2>
...

## Scores
- Voice consistency (how well it matches the original): NN/100, one-line reason
- Platform optimisation: NN/100, one-line reason
- Engagement potential: NN/100, one-line reason

## Bottom line
The single format most likely to bring new viewers to the original video, and why.
```

For the thread, show each tweet on its own line as `1/N text (NNN chars)`, counting the prefix. Keep every format ready to paste: no commentary inside the copy blocks.

Scores must be honest: a thread built on a weak source is not a 90. If the source is thin (a one-line description), cap Voice consistency near what the evidence supports and say so.

## Rules that matter, and why

- **Voice over polish.** Copy that sounds like the creator keeps their audience; generic content marketing prose loses it.
- **No invented proof.** Never fabricate stats, case studies, quotes, reviews or guarantees. A repurposed piece with a made-up number damages the creator's credibility.
- **Verify claims you add.** If you want to add context beyond the source, mark it as an addition for the creator to confirm.
- **Compliance only when needed.** Finance, health, legal, gambling and paid-promotion content get a short, relevant disclaimer or disclosure note; ordinary content gets none. General educational finance or health content needs only a one-line "educational, not advice" note; detailed rules apply to claims, returns, product promotion or ads (use `contentintel-ads`).
- **Numbers must reconcile.** If the source's figures do not add up, flag it in Creator notes before building on them; do not silently fix or repeat them.
- **Adapt to region and platform.** Use the audience's own references, currency and idiom, only if the source shows them.
- **Niche playbooks apply only when the content clearly belongs to that niche.**
- **One CTA per piece**, tied to the payoff, never "like and subscribe" boilerplate.

## When to read which reference

- `references/format-specs.md`: read before drafting any format. It has the per-format structures, checklists, the thread beat map, and the anti-AI filter to run last.
- `references/hooks-and-voice.md`: read when writing the thread opener, email subject, LinkedIn first line or Community post, or when the hook feels generic. It holds the five hook forces, saturation test, swipe-file patterns and CTA examples from the research.

## Hand-offs

Need captions, YouTube description or SRT for the video: `contentintel-caption`. Need a stronger title or thumbnail text: `contentintel-title`. Want to mine comments for what to write next: `contentintel-comments`.

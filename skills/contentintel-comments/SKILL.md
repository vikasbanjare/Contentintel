---
name: contentintel-comments
description: Mines a batch of video or social comments for audience insight (sentiment, recurring questions, objections, requests, content ideas) and drafts on-brand replies to each comment. Use this whenever the user pastes comments, shares a YouTube/Instagram/TikTok comment section, or asks "reply to these comments", "what is my audience saying", "what should I make next from the comments", "how do I handle this troll", "common objections", "comment replies" or "community management", even if they don't say 'ContentIntel'. Skips spam and trolls instead of feeding them, and matches each commenter's language.
---

# ContentIntel Comments

Two jobs from one pasted batch of comments: (1) draft replies a real creator would actually post, and (2) mine the batch for what the audience wants, fears and keeps asking. Replies build community and give the algorithm early engagement signals; the insight feeds the next video.

## Inputs

- The comments (paste, one per entry; author names optional). Likes per comment are useful: weight liked comments higher.
- Optional: video topic or context (needed to answer questions accurately; if missing, ask only when a question cannot be answered safely without it).
- Optional: reply tone (Friendly, Professional, Playful, Educational; default Friendly) and the creator's voice notes or sample past replies.
- Optional: platform (YouTube, Instagram, TikTok, LinkedIn) and niche.

If the user gives a video URL and you can fetch comments with an available tool, do so (up to about 50); otherwise ask them to paste. Never invent comments.

## Workflow

1. **Triage every comment** into one type: Praise, Question, Constructive criticism, Negative/troll, Spam/irrelevant, or Purchase/collab intent. Note its language. If the platform is not stated, say which one you assumed (for example YouTube).
2. **Mood snapshot.** Count positive / neutral / negative. Give percentages and an overall label: Positive, Mixed or Negative. (The original tool used a lexicon scorer with a comment counted positive above +0.6, negative below -0.6 on a normalised score, and overall Positive above +0.4 average, Negative below -0.4. Without a scorer, judge by hand with the same three buckets and say it is a manual read. Sarcasm, emoji and code-switched Hinglish are easy to misread; flag uncertain ones. Polite doubt, corrections and mixed comments go in "neutral/mixed" unless clearly negative or positive. An accusation or trust challenge such as "is this paid?" counts as negative for mood even when the right reply is calm and helpful; the mood bucket measures how the commenter feels, the reply type measures what you do about it.)
3. **Draft replies** per the approach table below, comment by comment, in each commenter's own language.
4. **Mine the batch** (see "Insight pass"): recurring questions, objections, requests, confusion, praise themes, pain words in their own phrasing.
5. **Turn insight into actions:** 3-5 content ideas, one pinned-comment or description fix, and one tip for lifting comment engagement on this kind of content.
6. **Score honestly** and write the report.

## Reply approach by comment type

| Type | Approach |
|---|---|
| Praise | Thank genuinely, then ask one specific follow-up question that invites another reply. |
| Question | Answer clearly and briefly, then invite further discussion. Do not guess facts; if the answer depends on something unknown, say what you will check or point to where it is covered. |
| Constructive criticism | Acknowledge the specific point, give context or redirect gracefully. Never defensive. |
| Negative / troll | Short and calm, or skip. Do not feed. If skipping, the reply text is `skip`. |
| Spam / irrelevant | Reply text is `skip`. |
| Trust challenge or accusation (for example "is this paid?") | Answer honestly and plainly, never defensive. State only facts the creator has confirmed; if sponsorship status is unknown, use `[FILL IN: sponsored or not, and what was disclosed]`. |
| Factual correction (commenter says something in the video was wrong) | Thank them, verify against the video or a source, correct publicly if they are right, and never argue first. If unverified, say you will check. |
| Purchase or collab intent | Acknowledge, give the next step only if the creator supplied it (`[FILL IN: link or contact route]`), and flag it to the creator as a conversion signal. |

Replies that need facts only the creator has (app name, sponsorship, links, prices) use `[FILL IN: what]` markers; never guess them. Do not promise future videos, fixes or features the creator has not committed to: use soft wording ("noted, I'll look into it") and mark it `[FILL IN: confirm you want to commit]` when a firmer promise would be natural. A question that asks for personal financial, medical or legal advice ("how much should I invest on a 20k salary?") is still type Question, but follow the regulated-topics rule: answer the general principle, never the personalised figure, and add the short non-advice note.

When a commenter's complaint is right (for example they say a goal is unrealistic on their income and the arithmetic supports them), say so graciously and give the honest nuance; do not defend the video's claim. If the creator's own figures do not reconcile (rule C in the hub), flag that to the creator in Creator notes, not in the public reply.

Style: warm but real, never bot-like. The 200-character guideline applies to the main reply; a compliance or caveat sentence may follow and is not counted. Go longer only if the question truly needs a detailed answer. Use emojis only if the commenter used them first. Match the requested tone and the creator's voice. Do not open every reply with "Thanks so much"; vary the openers and name something the person actually said.

Why this works: early replies (first 30-60 minutes after posting) feed engagement velocity that decides wider distribution; comment quality is searchable on Instagram; and a reply that asks a question creates a second comment. Details and confidence tags in `references/engagement-and-insight.md`.

## Insight pass (comment mining)

This part extends the original tool, which only drafted replies; the method is a straightforward content analysis, with no external research behind specific thresholds. Do it when there are about 10 or more comments, or whenever the user asks what the audience is saying.

- **Themes:** group comments into 3-6 themes; give counts ("7 of 40") rather than adjectives.
- **Questions people repeat:** each is a content idea or a FAQ to pin.
- **Objections and doubts:** the exact phrasing ("too risky right now", "returns are fake"). These become hooks, rebuttals or a follow-up video.
- **Requests:** things they asked you to cover next.
- **Confusion:** parts of the video that were unclear (a retention fix for the next edit).
- **Praise themes:** what to repeat.
- **Voice of customer:** 3-5 verbatim phrases worth reusing in titles, hooks or ad copy, quoted exactly and attributed to "a commenter", not by name.
- **Conversion signals:** "where do I buy", "link?", collab or sponsor mentions.

Use only what the comments show. If the batch is small, say the sample is too small to call a pattern.

## Output format

```
# Comment replies and audience insight
Platform: <...> | Tone: <...> | Comments read: N

## Verdict
Replies ready: X replies drafted, Y skipped, Z need the creator to fill in a marker (list the comment numbers).  Audience mood: Positive/Mixed/Negative (P% pos / N% neu / G% neg, manual read).

## Replies
For each comment (title = first ~60 chars of the comment, type in brackets):
**[Question] "What app do you use for SIP?..."**
Reply: <text, or `skip`>
(Why: one short line only when the choice is non-obvious, e.g. why a troll was skipped)

## What the audience is telling you
- Top themes with counts
- Repeated questions
- Objections (verbatim phrasing)
- Requests
- Confusion points

## Content ideas from the comments
1-5 ideas, each with the comment evidence behind it and a working title angle.

## Scores
- Community building potential: NN/100 (how much these replies invite a second exchange)
- Voice match: NN/100 (fit to the stated tone and the creator's voice). If no past replies were supplied, write "n/a (no baseline)" and say so.

## Bottom line
One tip to improve comment engagement on this type of content.
```

If there are more than about 30 comments, reply to the top 15-20 (most liked, all questions, all criticism) and list the rest by type with a suggested batch reply for the praise group, rather than 50 near-identical replies.

## Rules that matter, and why

- **Match each comment's language exactly** (Hindi stays Hindi, Hinglish stays Hinglish). A reply in another language reads as a bot and breaks trust.
- **Never invent facts, numbers, links, offers or guarantees** in a reply. A wrong answer in public is worse than a slow one.
- **Verify before asserting.** If a commenter makes a factual claim, do not confirm it unless it is in the video context; ask or correct politely.
- **Regulated topics:** for finance, health, legal or gambling comments, do not give personalised advice in a reply; keep it educational and, where the topic needs it, add a short non-advice note. Do not add disclaimers on ordinary content. General educational finance or health replies need only a one-line "educational, not advice" note; detailed rules apply to claims, returns, product promotion or ads (for ads use `contentintel-ads`). If figures in a comment or the creator's context do not add up, flag it in one line instead of repeating them.
- **Do not feed trolls.** Silence costs nothing; arguments grow the thread in the wrong direction.
- **Harassment, threats, self-harm mentions:** do not craft a clever reply. Flag it for the creator to handle or report on the platform, and for self-harm suggest a kind, brief reply that points to local support.
- **Personal data:** do not repeat commenters' personal details in insight sections.
- **Niche playbooks apply only when the content clearly belongs to that niche.**
- **Scores stay honest.** Generic replies score 50-60 even if polite.

## When to read which reference

- `references/engagement-and-insight.md`: read when the user asks why replying matters, how fast to reply, how to get more comments, how to pin or seed questions, or when you need the hook-force and archetype language to classify what kind of content draws which kind of comments.

## Hand-offs

Turn the repeated questions into a video: `contentintel-ideas` or `contentintel-script`. Reuse objections in ad copy: `contentintel-ads`. Audit the whole channel: `contentintel-audit`.

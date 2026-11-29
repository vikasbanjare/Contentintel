# Comment engagement and audience-insight reference

Confidence tags: [official] platform-stated; [practitioner] playbooks and audits; [tool rule] prompt rule from the original tool; [method] this skill's own analysis method with no external source; [unverified] not traced.

## 1. What the research says about comments
- Share / save / comment is the end of the attention chain (affect, then integration, then motivation) [core research, practitioner].
- The first 30-60 minutes after posting matter: early engagement velocity decides wider test audiences; reply to every early comment [practitioner, Instagram KB].
- Instagram's "Audition System": a post goes to a small non-follower test, a good result gets a wider audience, peak 6-12 hours [practitioner, as relayed in platform research].
- Comment quality is searchable on Instagram; ask specific questions in posts to attract searchable comments [practitioner].
- Comments are the stronger engagement signal compared with likes (the tool's own channel-audit logic treats them that way) [tool rule].
- Sends per reach (DM shares) are 3-5x more valuable than likes for new audiences (Mosseri, Jan 2025) [official per research]. Replies cannot create sends, but content that triggers "send this to a friend" comments tells you what to make more of.
- Engagement rate benchmarks by followers: under 1% weak, 1-3% normal, 3-6% strong, over 6% exceptional [practitioner]. Saves-to-likes over 10% = save-worthy [practitioner].
- Low IG sends usually mean the content is not opinionated or relatable enough: more opinions [practitioner].

## 2. Which content draws which comments (creator archetypes, practitioner)
- Educator: wins saves. Entertainer: wins shares. Transformer: wins follows. Challenger (tension + debate): wins comments. Storyteller: wins deep engagement; storytelling and mindset content has the highest comment volume. Authority: wins conversions.
- Use this when advising: if the user wants more comments, a contrarian or opinion hook invites debate; a story invites "me too" replies; a how-to invites questions.
- Five hook forces (curiosity, contrarian, emotional tension, specificity, subtle authority): when mining comments, note which force the viewers quote back, since that is the one resonating.

## 3. Prompts that lift comments (low friction)
- "Comment '[one word]' and I'll send the [resource]." [practitioner, script research CTA example]
- Ask one specific question at the end (not "thoughts?"); the original tool's reply rule for praise is the same pattern.
- Pin a comment that answers the most repeated question or states the one thing people confuse.
- Reply with a question to turn a comment into a thread.

## 4. Mood scoring heuristic [tool rule]
The original tool scored each comment with an AFINN-based sentiment library, with emoji and negation handling: normalised score above +0.6 = positive, below -0.6 = negative, else neutral. Overall label: average above +0.4 Positive, below -0.4 Negative, else Mixed. Lexicon scorers are weak on sarcasm, Hinglish and code-switching; do a manual pass on anything ambiguous.

## 5. Mining method [method]
1. Normalise: lowercase for matching, keep originals for quoting.
2. Tag each comment with type, sentiment, and any of: question, objection, request, confusion, praise theme, buy-intent.
3. Cluster by meaning, not by keyword; count each cluster.
4. Rank by (count x likes). Output top themes with counts and 1-2 verbatim examples.
5. Convert every top cluster to an action: video idea, pinned reply, description fix, FAQ, ad angle or hook.
6. State the sample size and limit conclusions to it. Comment sections are self-selected; they show the vocal audience, not everyone.

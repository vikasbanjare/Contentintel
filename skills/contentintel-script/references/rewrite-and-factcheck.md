# Rewrite logic, hook lock, and claim verification

This is the prescriptive rewriter the app runs after a check. The principle: a cosmetic edit is a failure. Rebuild what the analysis flagged as weak so the script would score about 20 points higher.

## Contents
1. Rewrite principles
2. Fix blocks, triggered by score thresholds
3. Hook lock
4. Constraints
5. Applying a hook rewrite to an existing script
6. Claim verification and fix
7. Re-check loop
8. Worked example (Hinglish, illustrative)

## 1. Rewrite principles
- Language law: detect the original script's language and script and write the whole rewrite in it. Never switch to English for a non-English original. If the user names a language, use only that.
- Preserve the creator's voice: same topic, same audience, same platform, same persona, same register (casual Hinglish stays casual Hinglish), same real facts. Keep their signature phrases and vocabulary where those lines were not flagged. Change what the diagnosis flagged, not their personality.
- Honour any direction the creator gives ("more aggressive hook", "shorter for Reels", "add a shocking stat") as the highest priority. "Add a shocking stat" is only allowed if a real, verified stat exists; otherwise say so and offer a qualitative alternative.
- Return the rewritten script alone when asked for a rewrite: no preamble, no label, no markdown.

## 2. Fix blocks (apply every block whose condition is met, using the real scores)
Only include the blocks for dimensions that scored below threshold. If nothing is below threshold, apply the "polish" block.

HOOK (when hook score is under 82, or unknown): REWRITE FROM ZERO.
- Quote what the analysis said was wrong with the current hook.
- Pick the ONE hook force that best fits the topic and apply it fully: CURIOSITY (open a loop), CONTRARIAN (challenge a belief), EMOTIONAL TENSION (a stake, fear or desire in the first line), SPECIFICITY (an exact number, result or timeframe), SUBTLE AUTHORITY (earned credibility without bragging).
- Adapt ONE template from `hook-swipe-file.md` to the exact topic: translate to the script's language, fill real specifics, never leave blanks.
- Hard rules: land the promise within 2-3 seconds; ONE concrete specific; never open with Hi / Today / In this video / So / Welcome back.

RETENTION (when under 78): RESTRUCTURE THE MIDDLE.
- Open-loop stacking: open a NEW question or tension before closing the previous one.
- Every 3-5 lines add a micro-hook: a surprising number, a direct question, a bold claim, or a sharp tone shift.
- Rewrite from scratch any beat marked weak (not HOOK or CTA beats), quoting its label and line.
- Move the first real payoff to about 25% of runtime. Use but/therefore logic; kill every "and then... and then" chain.

VALUE TIMING (when under 75): the first genuinely useful insight lands by line 3-4, not the final third. Front-load one concrete takeaway.

SHAREABILITY (when under 72): add ONE missing STEPPS lever:
- Practical value: a specific actionable tip the viewer will screenshot or save.
- Social currency: a surprising insight that makes the viewer look smart for sharing.
- High-arousal emotion: one genuine "wait, really?!" moment backed by a specific, true fact.
- Story: wrap the core point in "I [did X] -> [unexpected result] -> the lesson".

CTA (when under 72): ONE specific CTA that flows from the payoff just delivered. See `cta.md`.

POLISH (when nothing is below threshold): lead with the end result or a specific number and land it in 3 seconds; micro-hook every 3-5 lines; first actionable insight by 25%; one specific save/comment CTA tied to what was just taught.

## 3. Hook lock
If the creator has chosen a hook (from the three rewrites in the report, or one they wrote), that hook is LOCKED: the rewritten script must OPEN with it verbatim, or with only the lightest grammatical smoothing to fit the flow. Do not swap it for a different hook. Build the rest of the script so it pays off the promise the hook makes. When a hook is locked, skip the HOOK fix block and spend the effort on the middle and the CTA.

## 4. Constraints
- Target length about 85-105% of the original word count (the app uses 0.85x to 1.05x). Shorten only when asked or when the platform length is clearly exceeded.
- Same topic, audience and platform.
- Do not add facts the creator did not provide. Where a specific is missing, restructure around the qualitative point or leave a clearly marked "[add your real number]" note outside the script text rather than inventing one.

## 5. Applying a hook rewrite to an existing script
Swap ONLY the opening line or sentence and keep the body. Do not replace the whole first paragraph: pasted scripts are often one unbroken block, and overwriting the first block guts the script. Find the first sentence (up to the first . ! ? or line break), replace it with the new hook (add a full stop if missing), keep everything after it unchanged. Then check the second line still follows from the new hook; smooth the join if not.

## 6. Claim verification and fix
Scripts publish to real viewers, so facts get checked rather than asserted.
Independent check: for every factual, numeric, dated or named assertion, verify it (use web search if available in the session). Ignore pure opinion, style and storytelling. Per claim, set a status:
- verified: matches reliable sources.
- false: contradicted by reliable sources.
- unverified: no reliable source found, or too vague.
For anything false or unverified, give the correct fact in one short line, or say that no source exists. Cross-check against multiple reliable sources. Write the check in the script's own language. Summary line: overall factual reliability.
Output shape (readable):
```
Fact check: [one-line summary]
- [verified|false|unverified] "exact claim" -> [correction or empty] (source)
```
Fix: rewrite the script so it is factually correct and still strong, keeping topic, length, voice and platform. Correct any false number, name or date to the verified fact; soften or cut anything unverifiable (use "reportedly", "around", "some estimates say"); keep everything verified; do not introduce new unverifiable claims. A vague-but-true line beats a specific-but-fabricated one. Never invent a source or URL; cite only real ones. If you cannot verify (no search available), mark claims "unverified" and tell the user which lines to check, rather than guessing.
Sensitive topics (death, tragedy, conflict, accidents): handle with respect, but still deliver the work.

## 7. Re-check loop
After any rewrite, offer to re-score the new version with the same rubric. Grade it fresh: never anchor to the earlier score. Show before and after per dimension and the overall delta.

## 8. Worked example (Hinglish, illustrative)

Illustrative only: written while testing this skill. The lines show the pattern (throat-clearing opener replaced by a real problem, guarantee replaced by an honest consequence, generic CTA replaced by a save CTA tied to the payoff). Do not reuse the wording or treat the scores as measured.

Input (Instagram Reels, personal finance, 38 words): "Namaste dosto, aaj main aapko bataunga ki paise kaise bachaye. Dekhiye, sabse pehle apna budget banao. Phir har mahine 20% savings karo. Agar aap ye follow karenge toh aap ameer ban jayenge. Like aur subscribe karna mat bhoolna."

Diagnosis: overall 31. Hook 22 ("Namaste dosto, aaj main aapko bataunga" is throat-clearing; the topic only arrives at the end of line one), retention 30 (a flat list, no "lekin/isliye"), CTA 15 (generic and unrelated to the payoff), emotional arc 25 ("ameer ban jayenge" is a promise, not a feeling, and reads as a guarantee).

Hook rewrites (3, none inventing facts): minimal "Paise bachane ka pehla step budget hai, aur doosra 20%. Sirf 2 steps."; new angle "Salary aate hi gayab ho jaati hai? Problem budget nahi, order hai."; pattern interrupt "Pehle kharch, phir bachat: yehi galti aapko har mahine khali kar deti hai." Pick the one that the rest of the script can truly pay off.

Rewrite with hook 2 locked (about 105% of the original length): "Salary aate hi gayab ho jaati hai? Problem budget nahi, order hai. Pehle 20% savings alag karo, phir bacha hua kharch karo. Pehle mahine mein dikhega, kharch kahan faltu tha. Mahine ke end mein tight ho, toh ye save kar lo."

Why it works: the opener is a relatable problem (relevance), line two turns it into a surprising claim the rest pays off (open loop), the guarantee is gone, and the CTA is a save CTA placed straight after the payoff. Re-score with fresh eyes (about 72 in testing); name what is still weak (retention and emotion) instead of declaring victory.

Facts: "20% savings" is a common rule of thumb, not a law; say so in the script or caption. No search was available, so mark it unverified. Compliance: personal finance, so add a one-line "educational, not financial advice" note to the caption.

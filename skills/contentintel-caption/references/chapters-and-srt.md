# Chapters and SRT subtitles

Contents: 1 Source note | 2 YouTube chapters | 3 SRT format | 4 Timing and line rules | 5 Building SRT from a transcript | 6 Reviewing an existing SRT | 7 Language notes

## 1. Source note (read first)
The original tool did not prescribe chapter or subtitle timing rules in its prompt or research. What it did: it parsed SRT files (index, `HH:MM:SS,mmm --> HH:MM:SS,mmm`, text) and treated them as transcripts, and its platform research says chapters/timestamps improve average view duration. Everything marked [convention] below comes from general subtitling and YouTube practice, not from ContentIntel research. Treat the numbers as sensible defaults, not platform laws.

## 2. YouTube chapters
- Chapters improve AVD (platform research, practitioner).
- Format [official YouTube behaviour, general knowledge]: a list in the description, one per line, `0:00 Title`. The first timestamp must be `0:00`, there must be at least 3 chapters, and each chapter should be at least 10 seconds. Timestamps ascending.
- Titles [convention]: 2-6 words, keyword-bearing where natural, describe what the viewer gets ("Why index funds beat FDs"), not "Part 2".
- Derive chapter boundaries from topic shifts in the timed transcript, never invent a timestamp. If only an untimed script is supplied, estimate from word position using spoken pace (Hindi about 130 wpm, Hinglish about 140, English about 150) and label every timestamp as an estimate to be verified against the edit.
- The hook segment can be its own first chapter or folded into `0:00`; a strong first chapter title is a mini headline.
- Put the chapter list after the 2-line SEO opener and the "What you'll learn" bullets.

## 3. SRT format [standard]
```
1
00:00:00,000 --> 00:00:02,400
First subtitle line

2
00:00:02,500 --> 00:00:05,100
Second subtitle,
two lines max
```
- Sequential index from 1; timestamp line uses a comma before milliseconds; blank line between cues; UTF-8 encoding. Hindi or Hinglish subtitles stay in the script the creator spoke in (Devanagari or Roman).

## 4. Timing and line rules [convention, broadly the common broadcast/streaming defaults]
- Max 2 lines per cue, about 42 characters per line (shorter, 28-32, for vertical Reels/TikTok where the frame is narrow).
- Cue duration: minimum about 1 second, maximum about 6-7 seconds.
- Reading speed: about 17 characters per second or less for adults; slower for fast speech is better than cutting words. Short-form social often uses faster, 1-3 word burned-in captions: there keep the first caption 7 words or fewer (core research).
- Break at natural phrase boundaries, never mid-phrase or between an article and its noun; keep a gap of at least about 2 frames (about 80-100 ms) between cues; never overlap cues.
- Sync each cue to the spoken words; do not pre-roll more than a few hundred ms.
- Do not alter meaning when trimming. Remove filler ("um"), keep names, numbers and any figure exactly as spoken.
- Sound-off context: captions are a ranking factor on Instagram and essential for muted autoplay.

## 5. Building an SRT from a transcript
1. If the user gives a timed transcript (SRT, VTT, "0:42 text"), keep original timestamps; only re-segment cues that break the rules above and re-time proportionally by character count inside the original span.
2. If words have no timestamps, do not fabricate. Offer: (a) a script split into cue-sized lines with a note that timing must be added in an editor or transcription tool, or (b) estimated timing from word count and speech rate, clearly labelled as an estimate.
3. Run `scripts/srt_check.py` on the result and fix every ERROR; review WARNs.

## 6. Reviewing an existing SRT
Run `python3 scripts/srt_check.py file.srt` (optional `--max-cps 17 --max-line 42 --max-lines 2 --min-dur 1.0 --max-dur 7.0`). It reports: bad timestamp lines, end before start, overlaps, gaps under 2 frames, too many lines, long lines, short/long cues and characters-per-second above the limit. Summarise as a short list with cue numbers and a corrected version for the worst offenders.

## 7. Language notes
Subtitle in the language spoken. If the user wants translated subtitles, translate into a separate SRT with identical timestamps and adjust line length for the target script (Devanagari and CJK read denser per character). Flag machine translation of numbers, names and finance/health terms for human review.

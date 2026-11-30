#!/usr/bin/env python3
"""Weighted overall score for a ContentIntel script report.

Usage:
  overall.py "Hook strength=84" "Retention=58" "CTA=62" ...
  overall.py --json '{"Hook strength":84,"CTA":62}'
Weights (matched by keywords in the dimension name):
  hook 3 | retention/loop 2.5 | value/payoff 2 | cta 1.5 | pacing/deliver 1
  emotion/arc 1 | share/stepps 1 | anything else 1.5
Also prints words, estimated seconds (words/2.5) and the Reels/Shorts length flag when
given --text FILE. Add --lang hindi|hinglish|english (default english) to use the speaking
rate from the research: Hindi ~130 wpm, Hinglish ~140 wpm, English ~150 wpm. The 35 s Reels/Shorts
flag is advisory, not a platform limit.
"""
import re, sys, json

def weight(name):
    n = name.lower()
    if re.search(r"hook", n): return 3
    if re.search(r"reten|loop", n): return 2.5
    if re.search(r"value|payoff", n): return 2
    if re.search(r"cta|call to action", n): return 1.5
    if re.search(r"pacing|deliver", n): return 1
    if re.search(r"emotion|arc", n): return 1
    if re.search(r"share|stepps", n): return 1
    return 1.5

def main(argv):
    scores, text, lang = {}, None, "english"
    i = 0
    while i < len(argv):
        a = argv[i]
        if a == "--json":
            scores.update(json.loads(argv[i + 1])); i += 2; continue
        if a == "--lang":
            lang = argv[i + 1].lower(); i += 2; continue
        if a == "--text":
            text = open(argv[i + 1], encoding="utf-8").read(); i += 2; continue
        if "=" in a:
            k, v = a.rsplit("=", 1); scores[k.strip()] = float(v)
        i += 1
    if scores:
        w = sum(weight(k) for k in scores)
        total = sum(weight(k) * float(v) for k, v in scores.items())
        for k, v in scores.items():
            print(f"{k}: {v} (weight {weight(k)})")
        print("OVERALL:", max(0, min(100, round(total / w))))
    if text is not None:
        words = len(text.split())
        wpm = {"hindi": 130, "hinglish": 140, "english": 150}.get(lang, 150)
        secs = round(words / (wpm / 60))
        print(f"words={words} est_seconds={secs} ({wpm} wpm, {lang}); Reels/Shorts flag (advisory): {'trim' if secs > 35 else 'ok'}")
    if not scores and text is None:
        print(__doc__)

if __name__ == "__main__":
    main(sys.argv[1:])

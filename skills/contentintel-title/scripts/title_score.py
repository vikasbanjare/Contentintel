#!/usr/bin/env python3
"""Offline title CTR heuristic and batch ranker (ContentIntel).

A deterministic first-pass screen, not a prediction of real click-through.
It checks surface features only (length, number, question, brackets, power
words, openers, caps, curiosity phrases). The patterns are ENGLISH words, so
for Hindi, Hinglish or other languages the word-based factors will miss; in
that case rely on the judgement rubric in SKILL.md and treat this score as
partial. Never quote the score to a user as a measured CTR.

Usage:
  python3 title_score.py "Title one" "Title two" ...
  printf 'Title one\nTitle two\n' | python3 title_score.py -
  python3 title_score.py --json "Title one" "Title two"
  python3 title_score.py --keyword "SIP" "5 SIP Mistakes That Cost You"

Up to 8 titles are ranked (as in the original tool); extra lines are ignored.
"""
import argparse
import json
import re
import sys

MAX_TITLES = 8
MOBILE_CUT = 40  # phones often truncate around ~40 characters


def score_title(title):
    t = (title or "").strip()
    if len(t) < 5:
        return None
    score = 45
    factors = []

    def add(key, label, delta):
        nonlocal score
        score += delta
        factors.append({"key": key, "label": label, "delta": delta})

    n = len(t)
    if 50 <= n <= 70:
        add("len", "Ideal length (50-70 in the offline heuristic)", 10)
    elif n < 25:
        add("len", "Too short", -12)
    elif n > 100:
        add("len", "Very long", -8)

    if re.search(r"\d", t):
        add("num", "Has number", 9)
    if "?" in t:
        add("q", "Question", 7)
    if re.search(r"[\[(].{2,}[\])]", t):
        add("br", "Qualifier in brackets", 5)
    if re.search(r"\b(secret|never|always|stop|best|worst|mistake|truth|real|only|revealed|shocking|surprising|proven|ultimate|simple|instant|free)\b", t, re.I):
        add("pw", "Power word", 8)
    if re.match(r"^(how|why|what|when)\b", t, re.I):
        add("hw", "How/Why/What opener", 6)
    if re.search(r"\b(mistake|wrong|fail|worst|stop|never|avoid|don.t)\b", t, re.I):
        add("neg", "Negative hook", 5)
    if re.search(r"20\d\d", t):
        add("yr", "Year", 3)
    if re.match(r"^(hi |hey |hello |welcome |so |today |in this video |this is )", t, re.I):
        add("wo", "Weak opener", -14)
    caps = [w for w in t.split() if len(w) > 3 and w == w.upper() and re.search(r"[A-Z]", w)]
    if len(caps) >= 3:
        add("caps", "Too many ALL-CAPS words", -8)
    if re.search(r"\b(this is why|the reason|nobody|everyone|truth about|don.t know|hidden|before you)\b", t, re.I):
        add("cg", "Curiosity-gap phrase", 6)

    final = max(12, min(98, score))
    return {"title": t, "score": final, "chars": n, "factors": factors}


def mobile_preview(t):
    return t if len(t) <= MOBILE_CUT else t[:MOBILE_CUT] + "..."


def keyword_position(t, kw):
    if not kw:
        return None
    m = re.search(re.escape(kw), t, re.I)
    if not m:
        return {"keyword": kw, "found": False}
    word_index = len(t[: m.start()].split()) + 1
    return {"keyword": kw, "found": True, "char_start": m.start(),
            "word_number": word_index, "inside_first_40_chars": m.start() < MOBILE_CUT}


def rank(titles, keyword=None):
    rows = []
    for t in titles[:MAX_TITLES]:
        r = score_title(t)
        if not r:
            continue
        r["mobile_preview"] = mobile_preview(r["title"])
        r["keyword"] = keyword_position(r["title"], keyword)
        rows.append(r)
    rows.sort(key=lambda x: -x["score"])
    return rows


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("titles", nargs="*", help='titles, or "-" to read one per line from stdin')
    ap.add_argument("--keyword", help="primary keyword; reports its position")
    ap.add_argument("--json", action="store_true", help="machine-readable output")
    a = ap.parse_args()
    titles = a.titles
    if titles == ["-"] or not titles:
        titles = [l.strip() for l in sys.stdin.read().splitlines() if l.strip()]
    rows = rank(titles, a.keyword)
    if a.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
        return
    if not rows:
        print("No scorable titles (each needs at least 5 characters).")
        return
    for i, r in enumerate(rows, 1):
        mark = "WINNER " if i == 1 and len(rows) > 1 else ""
        print(f"{i}. [{r['score']}] {mark}{r['title']}  ({r['chars']} chars)")
        print("   mobile: " + r["mobile_preview"])
        if r["keyword"]:
            k = r["keyword"]
            print("   keyword: " + (f"'{k['keyword']}' at word {k['word_number']}, char {k['char_start']}"
                  + ("" if k["inside_first_40_chars"] else " (AFTER the 40-char cut)") if k["found"]
                  else f"'{k['keyword']}' not found"))
        print("   factors: " + (", ".join(f"{f['label']} ({f['delta']:+d})" for f in r["factors"]) or "none"))


if __name__ == "__main__":
    main()

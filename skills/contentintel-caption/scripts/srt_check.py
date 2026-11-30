#!/usr/bin/env python3
"""Lint an SRT subtitle file. Usage: srt_check.py FILE.srt [--max-cps 17] [--max-line 42] [--max-lines 2] [--min-dur 1.0] [--max-dur 7.0]
Exit code 1 if any ERROR is found. Defaults are general subtitling conventions, not platform laws."""
import argparse, re, sys

TS = re.compile(r"(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})")

def secs(h, m, s, ms):
    return int(h) * 3600 + int(m) * 60 + int(s) + int(ms.ljust(3, "0")) / 1000

def parse(text):
    text = text.lstrip("﻿").replace("\r\n", "\n").replace("\r", "\n")
    cues = []
    for block in re.split(r"\n\s*\n", text.strip()):
        lines = block.split("\n")
        ti = next((i for i, l in enumerate(lines) if "-->" in l), None)
        if ti is None:
            cues.append({"bad": block[:40]})
            continue
        m = TS.search(lines[ti])
        if not m:
            cues.append({"bad": lines[ti][:60]})
            continue
        idx = lines[0].strip() if ti > 0 else "?"
        cues.append({"idx": idx, "start": secs(*m.groups()[:4]), "end": secs(*m.groups()[4:]), "lines": lines[ti + 1:]})
    return cues

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("file")
    ap.add_argument("--max-cps", type=float, default=17)
    ap.add_argument("--max-line", type=int, default=42)
    ap.add_argument("--max-lines", type=int, default=2)
    ap.add_argument("--min-dur", type=float, default=1.0)
    ap.add_argument("--max-dur", type=float, default=7.0)
    a = ap.parse_args()
    with open(a.file, encoding="utf-8-sig") as f:
        cues = parse(f.read())
    errs, warns, prev = [], [], None
    n = 0
    for c in cues:
        if "bad" in c:
            errs.append(f"unparseable block: {c['bad']!r}")
            continue
        n += 1
        i = c["idx"]
        dur = c["end"] - c["start"]
        text = " ".join(l.strip() for l in c["lines"]).strip()
        if dur <= 0:
            errs.append(f"cue {i}: end is not after start")
            continue
        if not text:
            warns.append(f"cue {i}: empty text")
        if prev is not None:
            if c["start"] < prev["end"]:
                errs.append(f"cue {i}: overlaps previous cue by {prev['end'] - c['start']:.3f}s")
            elif c["start"] - prev["end"] < 0.08:
                warns.append(f"cue {i}: gap to previous under 80 ms")
            if c["start"] < prev["start"]:
                errs.append(f"cue {i}: starts before previous cue (out of order)")
        if len(c["lines"]) > a.max_lines:
            warns.append(f"cue {i}: {len(c['lines'])} lines (max {a.max_lines})")
        for l in c["lines"]:
            if len(l.strip()) > a.max_line:
                warns.append(f"cue {i}: line of {len(l.strip())} chars (max {a.max_line})")
        if dur < a.min_dur:
            warns.append(f"cue {i}: duration {dur:.2f}s under {a.min_dur}s")
        if dur > a.max_dur:
            warns.append(f"cue {i}: duration {dur:.2f}s over {a.max_dur}s")
        cps = len(text) / dur
        if cps > a.max_cps:
            warns.append(f"cue {i}: {cps:.1f} chars/sec (max {a.max_cps})")
        prev = c
    for e in errs:
        print("ERROR", e)
    for w in warns:
        print("WARN ", w)
    print(f"{n} cues checked: {len(errs)} errors, {len(warns)} warnings")
    sys.exit(1 if errs else 0)

if __name__ == "__main__":
    main()

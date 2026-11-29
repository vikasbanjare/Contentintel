#!/usr/bin/env python3
"""ads_lint.py - deterministic lint for Meta and Google ad copy (stdlib only).

Checks, using the same limits and rules as the ContentIntel Ads workflow:
  * character limits (Meta headline 27, description 25, primary text 125 visible / 150 max;
    Google RSA headline 30, description 90, paths 15, sitelink text 25 / lines 35, callouts 25)
  * RSA coverage (3-15 headlines, 2-4 descriptions, 10+ distinct headlines, duplicates)
  * risky-phrase flags (medical/miracle, income, personal attributes, guarantees, superlatives ...)
  * category compliance rules + missing disclaimer + unfilled [brackets]
  * writing-craft checks (generic filler, no number, weak opening, keyword in headline 1 ...)

Usage:
  python3 ads_lint.py --json ad.json
  cat ad.json | python3 ads_lint.py --json -
  python3 ads_lint.py --platform meta --primary "text" --headline "Short head" --description "Desc" \
        --category finance --market India
  python3 ads_lint.py --platform google --heads "H1" --heads "H2" --heads "H3" --desc "D1" --desc "D2"

JSON shape (every key optional):
  {"platform": "meta"|"google"|"both", "category": "finance", "market": "India", "disclaimer": "",
   "temp": "Cold", "brand": "Atlas", "keywords": "running shoes, half marathon",
   "meta":   {"primary": ["..."], "headline": ["..."], "description": ["..."]},
   "google": {"headlines": [...], "descriptions": [...], "paths": [...],
              "sitelinks": [{"text": "", "desc1": "", "desc2": ""}], "callouts": [...]}}

Exit code: 0 = no red findings, 1 = at least one red finding, 2 = bad input.
Limits are conservative platform figures (see references/platform-specs.md); a clean run is not
a guarantee of approval and is never legal advice.
"""
import argparse
import json
import re
import sys

SPEC = {
    "meta": {"primary": 125, "primary_min": 50, "primary_max": 150, "headline": 27, "description": 25},
    "google": {"headline": 30, "headline_min": 3, "headline_max": 15, "description": 90, "desc_min": 2,
               "desc_max": 4, "path": 15, "sitelink_text": 25, "sitelink_desc": 35, "callout": 25,
               "keywords_max": 15},
}

I = re.I
# (regex, level, rule, fix) - mirrors AD_RULES in the app.
AD_RULES = [
    (r"\b(cures?|cured|treats?|heals?|miracle|instant(ly)? (results|fix))\b", "red", "Medical or miracle claim",
     "Remove cure/treat/heal/miracle wording. Most products are disapproved for it."),
    (r"\blose\s+\d+\s*(kg|lbs?|pounds?|inches|cm)\b", "red", "Specific weight or size result",
     "Replace with the real mechanism or a typical, sourced result."),
    (r"\b(earn|make)\s+(\$|₹|€|£)?\d[\d,]*k?\s*(a|per|/)\s*(day|week|month)\b", "red", "Income claim",
     "Income examples need a typical-result disclosure. Safer to drop the number."),
    (r"\b(your (body|weight|skin|debt|bank|health|salary|income|age|finances?|credit score|diagnosis))\b", "red",
     "Personal attribute (Meta)", "Do not assert the viewer's body, finances or health. Describe the product, not the person."),
    (r"\b(are you|do you|have you|struggling with|tired of|suffering from)\b", "yellow",
     "Possible personal-attribute copy", "Meta can disapprove copy that implies a personal trait or situation. Lead with the product outcome instead."),
    (r"\b(guaranteed?|guarantee)\b", "yellow", "Guarantee claim",
     'Only say "guarantee" if the terms (what, how long, refund rule) are on the landing page.'),
    (r"\b(best|#1|number one|top[- ]rated|no\.?\s?1|cheapest|lowest price)\b", "yellow", "Superlative needs proof",
     'Name the source ("rated 4.8 by 2,300 buyers") or drop the superlative.'),
    (r"before\s*(and|&|/)\s*after", "yellow", "Before/after framing",
     "Meta restricts before/after imagery and claims. Avoid the framing in copy and creative."),
    (r"(!{2,}|\?{2,}|!\?|\?!)", "yellow", "Repeated punctuation", "Use one mark. Google disapproves excessive punctuation."),
    (r"\b[A-Z]{4,}\b", "yellow", "All-caps word",
     "Use sentence or title case. All-caps reads as shouting and Google can disapprove it."),  # case-sensitive on purpose
    (r"\b(click here)\b", "yellow", "Generic call to action", "Use a specific CTA that says what happens next."),
    (r"\b(shocking|sensational|you won'?t believe|doctors hate)\b", "yellow", "Sensational wording (Meta)",
     "Meta prohibits shocking or sensational copy. State the benefit plainly."),
]
CASE_SENSITIVE = {"All-caps word"}
AD_RULES = [(re.compile(p, 0 if r in CASE_SENSITIVE else I), l, r, f) for p, l, r, f in AD_RULES]

FILLER_RE = re.compile(
    r"\b(game[- ]?chang(er|ing)|revolutionary|cutting[- ]edge|next[- ]level|unlock|elevate|seamless(ly)?|world[- ]class|"
    r"state[- ]of[- ]the[- ]art|supercharge|synergy|leverage|look no further|one[- ]stop|in today'?s (fast[- ]paced )?world|"
    r"transform your)\b", I)

# Category compliance rules (deterministic, conservative) - mirrors COMPLIANCE_RULES.
# 4th element, when present, restricts the rule to one market.
COMPLIANCE_RULES = {
    "finance": [
        (r"\b(guaranteed|assured|sure[- ]?shot|risk[- ]?free|no risk|double your money)\b", "red", "Guaranteed or risk-free returns",
         "Remove it. Investment ads must not promise or imply assured returns."),
        (r"\b\d{1,3}\s?%\s*(returns?|profit|gains?|growth)\b", "yellow", "Specific return figure",
         'Past performance needs the period, the source and a "not indicative of future returns" line.'),
    ],
    "loans": [(r"\b(guaranteed approval|approval guaranteed|no credit check|no documents?|without documents?|instant (loan|approval))\b",
               "red", "Approval or no-check claim", 'Remove it. Platforms and regulators target "guaranteed approval" and "no credit check" claims.')],
    "insurance": [(r"\b(guaranteed (bonus|returns?)|assured returns?|risk[- ]?free)\b", "red", "Guaranteed returns or bonus",
                   "Remove it. Do not promise returns or bonuses.")],
    "crypto": [(r"\b(guaranteed|risk[- ]?free|get rich|can'?t lose|\d+x\b|to the moon)\b", "red", "Profit promise or hype",
                "Remove it. Never promise profit or imply it is safe.")],
    "health": [
        (r"\b(cures?|prevents?|treats?|reverses?|heals?)\b", "red", "Disease claim", "Do not claim to cure, treat or prevent disease or a condition."),
        (r"\b(diabetes|cancer|cataract|obesity|infertility|height increase|sexual (performance|stamina)|fairness|fair skin|hair regrowth)\b",
         "yellow", "Restricted condition", "In India, advertising remedies for certain listed conditions is restricted by law. Confirm before running."),
        (r"\b(100% safe|no side effects?|doctor recommended)\b", "yellow", "Safety or endorsement claim",
         "Needs substantiation. Do not imply a doctor endorsement without proof."),
    ],
    "beauty": [(r"\b(fairness|fair skin|skin lightening|permanent (hair )?removal|anti[- ]?ageing in \d+ days?)\b", "yellow",
                "Restricted cosmetic claim", "Skin-lightening and permanent-result claims are heavily restricted. Substantiate or remove.")],
    "education": [
        (r"\b(guaranteed|100%|assured)\s+(selection|placement|job|rank|admission|success|results?)\b", "red", "Guaranteed selection or placement",
         "India's 2024 coaching-ad guidelines bar guaranteed selection, job, rank or marks claims."),
        (r"\b(limited seats?|last (few )?seats?|only \d+ seats? left)\b", "yellow", "Urgency claim",
         "False urgency is prohibited. Keep it only if it is literally true."),
    ],
    "creator": [(r"\b(guaranteed|earn|make)\b[^.]{0,40}\b(income|money|lakhs?|crores?|\$\d)", "red", "Income claim",
                 "Income claims need substantiation and typical-result disclosure. Safer to remove.")],
    "gaming": [(r".", "red", "Gaming and betting ads",
                "Real-money gaming and betting ads are prohibited in India and restricted or certified-only elsewhere. Do not publish without legal clearance.", "India")],
    "alcohol": [(r".", "red", "Alcohol and tobacco ads",
                 "Direct alcohol and tobacco advertising is prohibited in India and age-gated or restricted elsewhere.", "India")],
    "realestate": [(r"\b(guaranteed|assured)\s+(appreciation|returns?|rental)\b", "red", "Guaranteed appreciation or yield",
                    "Remove it. Do not promise appreciation or rental returns.")],
}
REGULATED = {"health", "finance", "loans", "insurance", "crypto", "gaming", "alcohol", "realestate", "jobs"}
NO_DISCLAIMER_CHECK = {"gaming", "alcohol", "jobs"}
CATEGORIES = ["ecom", "fashion", "beauty", "health", "food", "education", "finance", "loans", "insurance", "crypto",
              "gaming", "alcohol", "realestate", "jobs", "saas", "b2b", "local", "travel", "creator", "other"]

LEVEL_ORDER = {"red": 0, "yellow": 1, "info": 2}


def f(level, where, rule, fix):
    return {"level": level, "where": where, "rule": rule, "fix": fix}


def clean(s):
    return re.sub(r"\s+", " ", str(s if s is not None else "")).strip()


def as_list(x):
    if x is None:
        return []
    if isinstance(x, str):
        return [x] if x.strip() else []
    return [clean(v if not isinstance(v, dict) else v.get("text", "")) for v in x if clean(v if not isinstance(v, dict) else v.get("text", ""))]


NEGATION_BEFORE = re.compile(r"\b(not|no|never|isn'?t|aren'?t|doesn'?t|don'?t|cannot|can'?t|without|nor|neither)\b[^.!?\n]{0,28}$", re.I)


def rule_hit(rx, text, flags=I):
    """True if the rule matches somewhere that is NOT negated. "not guaranteed" and "do not offer
    guaranteed returns" are the honest wording disclaimers use, so they must not be flagged.
    Category-ban rules (pattern ".") always fire."""
    rx = rx if hasattr(rx, "finditer") else re.compile(rx, flags)
    if rx.pattern == ".":
        return bool(rx.search(text))
    for m in rx.finditer(text):
        if not NEGATION_BEFORE.search(text[max(0, m.start() - 40):m.start()]):
            return True
    return False


def lint_field(text, limit, where):
    """Character limit + risky-phrase rules for one string."""
    out = []
    t = str(text or "")
    if limit and len(t) > limit:
        out.append(f("red", where, "Over the character limit", "%d/%d. Cut %d characters." % (len(t), limit, len(t) - limit)))
    for rx, level, rule, fix in AD_RULES:
        if rule_hit(rx, t):
            out.append(f(level, where, rule, fix))
    return out


def rsa_coverage(heads, descs):
    g = SPEC["google"]
    out = []
    uniq = len({h.strip().lower() for h in heads})
    if len(heads) < g["headline_min"]:
        out.append(f("red", "RSA", "Too few headlines", "Google needs at least %d. You have %d." % (g["headline_min"], len(heads))))
    elif uniq < 10:
        out.append(f("yellow", "RSA", "Headline coverage",
                     "%d distinct headlines. Aim for 10 to 15 that each say something different (keyword, benefit, proof, offer, CTA, brand)." % uniq))
    if len(heads) > g["headline_max"]:
        out.append(f("red", "RSA", "Too many headlines", "Google allows at most %d. You have %d." % (g["headline_max"], len(heads))))
    if uniq < len(heads):
        out.append(f("yellow", "RSA", "Duplicate headlines", "Two headlines are the same. Replace one with a new angle."))
    if len(descs) < g["desc_min"]:
        out.append(f("red", "RSA", "Too few descriptions", "Google needs at least %d descriptions." % g["desc_min"]))
    if len(descs) > g["desc_max"]:
        out.append(f("red", "RSA", "Too many descriptions", "Google allows at most %d. You have %d." % (g["desc_max"], len(descs))))
    if len({d.strip().lower() for d in descs}) < len(descs):
        out.append(f("yellow", "RSA", "Duplicate descriptions", "Two descriptions are the same. Give each a different job."))
    return out


def craft_lint(platform, primaries, heads, descs, headline_meta, temp, brand, keys):
    """Writing-craft checks (practitioner conventions, not platform rules)."""
    out = []
    texts = [t for t in (primaries + headline_meta + heads + descs) if t]
    if any(FILLER_RE.search(t) for t in texts):
        out.append(f("yellow", "copy", "Generic filler words",
                     "Replace buzzwords (game-changer, unlock, seamless, next-level...) with a concrete fact: a number, material, time or price."))
    if platform == "meta":
        for i, p in enumerate(primaries, 1):
            first = p.strip()[:125]
            where = "primary text %d" % i
            if not re.search(r"\d", p) and len(p) > 40:
                out.append(f("yellow", where, "No concrete number", "Add one specific number or fact (price, count, time, size, rating). Specifics beat adjectives."))
            if re.match(r"(introducing|meet|hi|hello|welcome|are you looking)", first, I):
                out.append(f("yellow", where, "Weak opening", 'Do not open with a greeting or "Introducing". Lead with the problem or outcome in the first line.'))
            if temp.lower() == "cold" and brand and first.lower().startswith(brand.lower()):
                out.append(f("yellow", where, "Opens on the brand name", "A cold audience does not know the brand yet. Open with the problem or outcome."))
    if platform == "google" and heads:
        kws = [k.strip().lower() for k in re.split(r"[,\n]", keys or "") if len(k.strip()) > 2]
        hs = [h.lower() for h in heads]
        if kws and not any(k in h or k.split(" ")[0] in h for k in kws for h in hs):
            out.append(f("yellow", "RSA headlines", "No keyword in headlines", "Put your main keyword in headline 1 so the ad matches what people search."))
        starts = {}
        for h in hs:
            w = h.split()[0] if h.split() else ""
            starts[w] = starts.get(w, 0) + 1
        if any(c >= 4 for c in starts.values()):
            out.append(f("yellow", "RSA headlines", "Repetitive headlines",
                         "Four or more headlines start with the same word. Give each one a different job (keyword, benefit, proof, offer, CTA, brand)."))
        if not any(re.search(r"[\d%₹$£€]", h) for h in hs):
            out.append(f("yellow", "RSA headlines", "No specifics in headlines", "Add a headline with a number, price or proof point."))
    return out


# Standard disclaimer phrases: if the copy already carries one, do not say "No disclaimer set".
DISCLAIMER_HINT = re.compile(r"subject to market risks|subject matter of solicitation|not indicative of future|past performance|"
                             r"results may vary|individual results|terms and conditions apply|t&c apply|t&cs apply|regulatory recourse|"
                             r"rera reg|consult your doctor|read all (scheme|related) documents|not intended to diagnose|for representation only", I)


def compliance_check(cat, market, texts, disclaimer):
    out = []
    body = "\n".join(texts)
    for rule in COMPLIANCE_RULES.get(cat, []):
        rx, level, name, fix = rule[:4]
        mk = rule[4] if len(rule) > 4 else None
        if (not mk or mk.lower() == market.lower()) and rule_hit(re.compile(rx, I | re.S), body):
            out.append(f(level, "compliance", name, fix))
    if cat in REGULATED and not (disclaimer or "").strip() and cat not in NO_DISCLAIMER_CHECK and not DISCLAIMER_HINT.search(body):
        out.append(f("yellow", "compliance", "No disclaimer set",
                     "This is a regulated category. Add the required disclaimer (suggested wording is in references/policy-and-compliance.md; confirm with a lawyer)."))
    if cat == "realestate" and not re.search(r"rera", body + " " + (disclaimer or ""), I):
        out.append(f("yellow", "compliance", "RERA number missing", "India requires the RERA registration number in real-estate ads."))
    if re.search(r"\[[^\]]+\]", disclaimer or ""):
        out.append(f("red", "compliance", "Disclaimer has unfilled [brackets]", "Fill in the bracketed details before using the disclaimer."))
    return out


def lint(d):
    """Return (findings, summary dict). d is the normalised input dict."""
    findings = []
    platform = (d.get("platform") or "").lower()
    meta = d.get("meta") or {}
    google = d.get("google") or {}
    primaries = as_list(meta.get("primary"))
    mheads = as_list(meta.get("headline"))
    mdescs = as_list(meta.get("description"))
    gheads = as_list(google.get("headlines"))
    gdescs = as_list(google.get("descriptions"))
    paths = as_list(google.get("paths"))
    callouts = as_list(google.get("callouts"))
    sitelinks = [s for s in (google.get("sitelinks") or []) if isinstance(s, dict) and clean(s.get("text"))]
    if not platform:
        platform = "both" if ((primaries or mheads) and gheads) else ("google" if gheads else "meta")
    do_meta = platform in ("meta", "both")
    do_google = platform in ("google", "both")
    sm, sg = SPEC["meta"], SPEC["google"]
    shown = []
    disc = (d.get("disclaimer") or "").strip()

    if do_meta:
        for i, p in enumerate(primaries, 1):
            where = "Meta primary %d" % i
            findings += lint_field(p, None, where)
            first = p[:sm["primary"]]
            shown.append(("Meta feed text %d (what people see before 'See more')" % i, first + ("..." if len(p) > sm["primary"] else "")))
            body_len = len(p.replace(disc, "").strip()) if disc else len(p)  # a disclaimer at the end is not copy
            if body_len > 300:
                findings.append(f("yellow", where, "Longer than 300 characters",
                                  "%d chars before any disclaimer. Meta recommends 50-150 and ~300 is the practical ceiling; only ~%d show before 'See more'. Keep the hook, key specific and offer in the first line." % (body_len, sm["primary"])))
            elif len(p) > sm["primary"]:
                findings.append(f("info", where, "Truncates at ~125 characters",
                                  "%d chars: the text after character %d sits behind 'See more'. Make sure the hook and the key specific are before it." % (len(p), sm["primary"])))
            elif len(p) < sm["primary_min"]:
                findings.append(f("info", where, "Shorter than 50 characters", "%d chars. Fine for a punchy hook; check it still carries one concrete specific." % len(p)))
        for i, h in enumerate(mheads, 1):
            findings += lint_field(h, sm["headline"], "Meta headline %d" % i)
        for i, x in enumerate(mdescs, 1):
            findings += lint_field(x, sm["description"], "Meta description %d" % i)
        for i, h in enumerate(mheads, 1):
            shown.append(("Meta headline %d (%d/%d)" % (i, len(h), sm["headline"]), h))
        for i, x in enumerate(mdescs, 1):
            shown.append(("Meta description %d (%d/%d)" % (i, len(x), sm["description"]), x))
        if not primaries and not mheads:
            findings.append(f("info", "Meta", "No Meta copy supplied", "Nothing to check for Meta."))

    if do_google:
        for i, h in enumerate(gheads, 1):
            shown.append(("Google headline %d (%d/%d)" % (i, len(h), sg["headline"]), h))
            findings += lint_field(h, sg["headline"], "Google headline %d" % i)
        for i, x in enumerate(gdescs, 1):
            shown.append(("Google description %d (%d/%d)" % (i, len(x), sg["description"]), x))
            findings += lint_field(x, sg["description"], "Google description %d" % i)
        for i, p in enumerate(paths, 1):
            if len(p) > sg["path"]:
                findings.append(f("red", "Google path %d" % i, "Over the character limit", "%d/%d. Cut %d characters." % (len(p), sg["path"], len(p) - sg["path"])))
            if re.search(r"\s", p):
                findings.append(f("yellow", "Google path %d" % i, "Space in path", "Use hyphens, no spaces."))
        if len(paths) > 2:
            findings.append(f("red", "Google paths", "Too many path fields", "Google has two path fields."))
        for i, s in enumerate(sitelinks, 1):
            findings += lint_field(clean(s.get("text")), sg["sitelink_text"], "Sitelink %d text" % i)
            for k in ("desc1", "desc2"):
                if clean(s.get(k)):
                    findings += lint_field(clean(s.get(k)), sg["sitelink_desc"], "Sitelink %d %s" % (i, k))
        for i, c in enumerate(callouts, 1):
            findings += lint_field(c, sg["callout"], "Callout %d" % i)
        if gheads or gdescs:
            findings += rsa_coverage(gheads, gdescs)
        else:
            findings.append(f("info", "Google", "No Google copy supplied", "Nothing to check for Google."))
        kws = as_list(google.get("keywords"))
        if len(kws) > sg["keywords_max"]:
            findings.append(f("info", "Google keywords", "Many keywords", "%d keywords. Keep tight themed ad groups (the workflow starts with up to %d)." % (len(kws), sg["keywords_max"])))

    cat = (d.get("category") or "other").lower()
    if cat not in CATEGORIES:
        findings.append(f("info", "category", "Unknown category '%s'" % cat, "Using universal rules only. Known: " + ", ".join(CATEGORIES)))
        cat = "other"
    market = d.get("market") or "India"
    all_texts = (primaries if do_meta else []) + (mheads + mdescs if do_meta else []) + (gheads + gdescs + callouts if do_google else [])
    findings += compliance_check(cat, market, all_texts, d.get("disclaimer") or "")
    findings += craft_lint("meta" if do_meta and not do_google else ("google" if do_google and not do_meta else "meta"),
                           primaries if do_meta else [], gheads if do_google else [], gdescs if do_google else [],
                           mheads if do_meta else [], d.get("temp") or "Cold", d.get("brand") or "", d.get("keywords") or "")
    if platform == "both" and do_google:  # google craft checks too
        findings += [x for x in craft_lint("google", [], gheads, gdescs, [], d.get("temp") or "Cold", d.get("brand") or "", d.get("keywords") or "")
                     if x["rule"] != "Generic filler words"]

    # De-duplicate identical (where, rule) pairs, sort red -> yellow -> info.
    seen, uniq = set(), []
    for x in findings:
        k = (x["where"], x["rule"])
        if k not in seen:
            seen.add(k)
            uniq.append(x)
    uniq.sort(key=lambda x: LEVEL_ORDER[x["level"]])
    summary = {
        "platform": platform, "category": cat, "market": market,
        "red": sum(1 for x in uniq if x["level"] == "red"),
        "yellow": sum(1 for x in uniq if x["level"] == "yellow"),
        "info": sum(1 for x in uniq if x["level"] == "info"),
        "shown": shown,
        "counts": {"meta_primary": len(primaries), "meta_headlines": len(mheads), "meta_descriptions": len(mdescs),
                   "google_headlines": len(gheads), "google_descriptions": len(gdescs),
                   "google_distinct_headlines": len({h.lower() for h in gheads})},
    }
    return uniq, summary


def render(findings, summary):
    lines = ["ADS LINT  platform=%s category=%s market=%s" % (summary["platform"], summary["category"], summary["market"])]
    c = summary["counts"]
    lines.append("counts: Meta %d primary / %d headlines / %d desc | Google %d headlines (%d distinct) / %d desc" % (
        c["meta_primary"], c["meta_headlines"], c["meta_descriptions"], c["google_headlines"], c["google_distinct_headlines"], c["google_descriptions"]))
    for label, text in summary["shown"]:
        lines.append("  %s: %s" % (label, text))
    lines.append("")
    if not findings:
        lines.append("No findings. (A clean lint is not a guarantee of approval.)")
    tag = {"red": "RED   ", "yellow": "YELLOW", "info": "INFO  "}
    for x in findings:
        lines.append("[%s] %s - %s: %s" % (tag[x["level"]], x["where"], x["rule"], x["fix"]))
    lines.append("")
    lines.append("SUMMARY: %d red, %d yellow, %d info -> %s" % (
        summary["red"], summary["yellow"], summary["info"],
        "FIX RED ITEMS BEFORE USE" if summary["red"] else ("review yellow items" if summary["yellow"] else "clean")))
    return "\n".join(lines)


def build_parser():
    p = argparse.ArgumentParser(description="Lint Meta / Google ad copy against character limits, RSA coverage and risky phrases.")
    p.add_argument("--json", help="JSON file with the ad copy, or - for stdin")
    p.add_argument("--platform", choices=["meta", "google", "both"])
    p.add_argument("--category", default=None, help="one of: " + ", ".join(CATEGORIES))
    p.add_argument("--market", default=None, help="India, US, UK, EU, Other")
    p.add_argument("--disclaimer", default=None)
    p.add_argument("--temp", default=None, choices=["Cold", "Warm", "Hot"])
    p.add_argument("--brand", default=None)
    p.add_argument("--keywords", default=None, help="comma-separated target keywords (Google)")
    p.add_argument("--primary", action="append", help="Meta primary text (repeatable)")
    p.add_argument("--headline", action="append", help="Meta headline (repeatable)")
    p.add_argument("--description", action="append", help="Meta description (repeatable)")
    p.add_argument("--heads", action="append", help="Google RSA headline (repeatable)")
    p.add_argument("--desc", action="append", help="Google RSA description (repeatable)")
    p.add_argument("--path", action="append", help="Google path field (repeatable)")
    p.add_argument("--callout", action="append", help="Google callout (repeatable)")
    p.add_argument("--sitelink", action="append", help="Google sitelink as 'text|desc1|desc2' (repeatable)")
    p.add_argument("--format", choices=["text", "json"], default="text")
    return p


def main(argv=None):
    a = build_parser().parse_args(argv)
    d = {}
    if a.json:
        try:
            raw = sys.stdin.read() if a.json == "-" else open(a.json, encoding="utf-8").read()
            d = json.loads(raw)
            if not isinstance(d, dict):
                raise ValueError("top level must be an object")
        except (OSError, ValueError) as e:
            print("input error: %s" % e, file=sys.stderr)
            return 2
    for k in ("platform", "category", "market", "disclaimer", "temp", "brand", "keywords"):
        v = getattr(a, k)
        if v is not None:
            d[k] = v
    meta, google = d.setdefault("meta", {}), d.setdefault("google", {})
    for flag, bucket, key in (("primary", meta, "primary"), ("headline", meta, "headline"), ("description", meta, "description"),
                              ("heads", google, "headlines"), ("desc", google, "descriptions"), ("path", google, "paths"),
                              ("callout", google, "callouts")):
        v = getattr(a, flag)
        if v:
            bucket[key] = as_list(bucket.get(key)) + v
    if a.sitelink:
        google["sitelinks"] = list(google.get("sitelinks") or []) + [dict(zip(("text", "desc1", "desc2"), s.split("|"))) for s in a.sitelink]
    if not (meta.get("primary") or meta.get("headline") or google.get("headlines") or google.get("descriptions")
            or meta.get("description")):
        print("input error: no ad copy supplied (use --json or the copy flags)", file=sys.stderr)
        return 2
    findings, summary = lint(d)
    if a.format == "json":
        print(json.dumps({"summary": summary, "findings": findings}, ensure_ascii=False, indent=2))
    else:
        print(render(findings, summary))
    return 1 if summary["red"] else 0


if __name__ == "__main__":
    sys.exit(main())

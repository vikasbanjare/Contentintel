#!/usr/bin/env python3
"""Channel analytics for ContentIntel audit / competitor skills.

Ports the app's analyzers (channel metrics, title patterns, format performance,
content pillars, deep competitor analysis) so the numbers quoted in a report are
computed, not guessed.

Input: a JSON list (or {"videos":[...]}) or a CSV file with one row per video.
Accepted field names (case-insensitive, first match wins):
  title                      title | name
  views                      views | viewCount | view_count
  likes                      likes | likeCount | like_count
  comments                   comments | commentCount | comment_count
  duration                   duration | length  (seconds, m:ss, h:mm:ss, ISO-8601 PT#H#M#S)
  published                  published | publishedAt | date | upload_date | age_days
                             (ISO date/datetime; or use age_days with --now)

Usage:
  python3 channel_metrics.py videos.json [--subs 120000] [--now 2026-11-29] [--format text|json]
                             [--group-by channel] [--label NAME]

  --group-by FIELD  one combined file with a FIELD column (e.g. channel) gives one full report per
                    value. --subs is not applied to groups (subscriber counts differ); a per-row
                    subs / subscribers column is used if present.
  --label NAME      names a single-channel report (e.g. "Me" or a rival's name).

Changes from the app (all deliberate):
- Median of an even number of values is the conventional average of the two middle values
  (the app used the upper-middle value, which overstated it).
- Posting day reports ties ("Tuesday and Saturday tied at 4") instead of a single winner.
- Growth momentum (newest half vs oldest half, raw views) is now paired with age-adjusted
  velocity (views/day) for the same two halves; a one-line caution prints when they disagree,
  because young videos have had less time to collect views.
- The gap pattern (min / median / max days between posts) is reported next to the average gap,
  since an average hides bursty posting.
- The negative-framing title pattern matches plurals (mistake, mistakes).

Deliberate differences from the app: content-pillar tokenisation is Unicode-aware
(the app only keeps a-z0-9, so Hindi/other-script titles produced no pillars; non-ASCII words of 2+ characters are kept here);
time of day reports 'unknown' when the data has dates but no times;
times of day are read as written in the timestamp (the app used the viewer's
local clock).
"""
import sys, re, json, csv, math, argparse
from datetime import datetime, timedelta, timezone

DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
STOP = set('the a an to of in on for and or my your our how why what when is are was i you he she it this that with from at by as be do did does can will vs not no but if so up out get got new best top ever most all one two more than then now here there they them their his her we us me am pm ft feat'.split())


def jsround(x):
    return int(math.floor(x + 0.5))


def num(x):
    try:
        return int(float(str(x).replace(',', '').strip()))
    except Exception:
        return 0


def pick(row, names):
    low = {k.lower(): v for k, v in row.items()}
    for n in names:
        if n.lower() in low and low[n.lower()] not in (None, ''):
            return low[n.lower()]
    return None


def dur_secs(v):
    if v is None:
        return 0
    s = str(v).strip()
    m = re.match(r'^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$', s)
    if m:
        h, mn, sec = (int(g or 0) for g in m.groups())
        return h * 3600 + mn * 60 + sec
    if ':' in s:
        parts = [int(p) for p in s.split(':') if p.strip().isdigit()]
        t = 0
        for p in parts:
            t = t * 60 + p
        return t
    try:
        return int(float(s))
    except Exception:
        return 0


def parse_date(v, age_days, now):
    if v:
        s = str(v).strip().replace('Z', '+00:00')
        try:
            d = datetime.fromisoformat(s)
        except ValueError:
            d = None
            for f in ('%Y-%m-%d', '%d/%m/%Y', '%m/%d/%Y', '%d %b %Y', '%b %d, %Y'):
                try:
                    d = datetime.strptime(s, f)
                    break
                except ValueError:
                    pass
        if d is not None:
            return d.replace(tzinfo=None) if d.tzinfo else d
    if age_days is not None:
        return now - timedelta(days=float(age_days))
    return None


def load(path, now, group_by=None):
    with open(path, encoding='utf-8-sig') as f:
        text = f.read()
    if path.lower().endswith('.json') or text.lstrip().startswith(('[', '{')):
        data = json.loads(text)
        rows = data.get('videos', data) if isinstance(data, dict) else data
    else:
        rows = list(csv.DictReader(text.splitlines()))
    vids = []
    for r in rows:
        vids.append({
            'title': str(pick(r, ['title', 'name']) or ''),
            'views': num(pick(r, ['views', 'viewCount', 'view_count'])),
            'likes': num(pick(r, ['likes', 'likeCount', 'like_count'])),
            'comments': num(pick(r, ['comments', 'commentCount', 'comment_count'])),
            'dur': dur_secs(pick(r, ['duration', 'length'])),
            'date': parse_date(pick(r, ['published', 'publishedAt', 'date', 'upload_date']), pick(r, ['age_days']), now),
            'group': str(pick(r, [group_by])) if group_by and pick(r, [group_by]) is not None else None,
            'subs': num(pick(r, ['subs', 'subscribers', 'subscriber_count'])),
        })
    return vids


def mean(a):
    return sum(a) / len(a) if a else 0


def median(a):
    """Conventional median: average of the two middle values for an even count."""
    s = sorted(a)
    n = len(s)
    if not n:
        return 0
    return s[n // 2] if n % 2 else (s[n // 2 - 1] + s[n // 2]) / 2


def channel_metrics(vids):
    if not vids:
        return None
    dated = sorted([v for v in vids if v['date']], key=lambda v: v['date'], reverse=True)
    dates = [v['date'] for v in dated]
    gap = ppm = ppw = None
    gap_pattern = None
    if len(dates) >= 2:
        gaps = [(dates[i] - dates[i + 1]).total_seconds() / 86400 for i in range(len(dates) - 1)]
        gap_pattern = dict(min=jsround(min(gaps) * 10) / 10, median=jsround(median(gaps) * 10) / 10,
                           max=jsround(max(gaps) * 10) / 10)
        span = (dates[0] - dates[-1]).total_seconds() / 86400
        gap = jsround(span / (len(dates) - 1))
        if span > 0:
            ppm = jsround(len(dates) / span * 30 * 10) / 10
            ppw = jsround(len(dates) / span * 7 * 10) / 10
    dc = [0] * 7
    hc = [0] * 24
    for d in dates:
        dc[(d.weekday() + 1) % 7] += 1
        hc[d.hour] += 1
    top_days = [DAYS[i] for i, c in enumerate(dc) if dates and c == max(dc)]
    top_day_count = max(dc) if dates else 0
    if not top_days:
        top_day = None
    elif len(top_days) == 1:
        top_day = top_days[0]
    else:
        top_day = ' and '.join([', '.join(top_days[:-1]), top_days[-1]] if len(top_days) > 2 else top_days) + f' tied at {top_day_count}'
    day_dist = ', '.join(f'{DAYS[i]}({c})' for i, c in enumerate(dc) if c)
    th = hc.index(max(hc)) if dates else 0
    if dates and not any(hc[1:]) and hc[0] == len(dates):
        slot = 'unknown (dates only, no time of day in the data)'
    else:
            slot = ('Late night (12-6am)' if th < 6 else 'Morning (6am-12pm)' if th < 12
                else 'Afternoon (12-6pm)' if th < 18 else 'Evening (6pm-12am)')
    ws = [v for v in vids if v['views'] > 0]
    out = dict(avgViews=0, avgLikes=0, avgComments=0, avgEngRate=0, top=None, bottom=None)
    if ws:
        byv = sorted(ws, key=lambda v: -v['views'])
        out['top'], out['bottom'] = byv[0], byv[-1]
        out['avgViews'] = jsround(mean([v['views'] for v in ws]))
        out['avgLikes'] = jsround(mean([v['likes'] for v in ws]))
        out['avgComments'] = jsround(mean([v['comments'] for v in ws]))
        rates = [(v['likes'] + v['comments']) / v['views'] * 100 for v in ws]
        out['avgEngRate'] = jsround(mean(rates) * 100) / 100
    durs = [v['dur'] for v in vids if v['dur'] > 0]
    out.update(
        avgGapDays=gap, gapPattern=gap_pattern, topDays=top_days, topDayCount=top_day_count, postsPerMonth=ppm, postsPerWeek=ppw, topDay=top_day, dayDist=day_dist,
        timeSlot=slot, avgDurSecs=jsround(mean(durs)) if durs else 0,
        shorts=len([d for d in durs if d <= 60]),
        mids=len([d for d in durs if 60 < d <= 600]),
        longs=len([d for d in durs if d > 600]),
        totalVideos=len(vids), withStats=len(ws))
    return out


PATTERNS = [
    ('Numbered list', lambda t: re.search(r'\b\d+\s+(ways|tips|things|reasons|mistakes|steps|secrets|signs|habits|rules)\b', t, re.I)),
    ('Has a number', lambda t: re.search(r'\d', t)),
    ('Question', lambda t: '?' in t),
    ('How/Why/What', lambda t: re.search(r'^(how|why|what|when)\b', t, re.I)),
    ('Negative framing', lambda t: re.search(r"\b(mistakes?|wrong|fail(s|ed|ure|ures)?|worst|stop|never|avoid|don.?t)\b", t, re.I)),
    ('Power word', lambda t: re.search(r'\b(secret|never|always|best|worst|truth|only|revealed|shocking|proven|ultimate|free|nobody|everyone)\b', t, re.I)),
    ('Bracket/qualifier', lambda t: re.search(r'[\[(].+[\])]', t)),
    ('Year', lambda t: re.search(r'20\d\d', t)),
]


def title_patterns(vids):
    wv = [v for v in vids if v['views'] > 0]
    if len(wv) < 3:
        return []
    avg_all = mean([v['views'] for v in wv])
    out = []
    for label, test in PATTERNS:
        hits = [v for v in wv if test(v['title'])]
        if not hits:
            continue
        avg = mean([v['views'] for v in hits])
        out.append(dict(label=label, count=len(hits), avgViews=jsround(avg),
                        lift=jsround((avg / avg_all - 1) * 100) if avg_all > 0 else 0))
    return sorted(out, key=lambda p: -p['lift'])


def format_perf(vids):
    wv = [v for v in vids if v['views'] > 0]
    if not wv:
        return None
    b = {'Shorts': [], 'Mid': [], 'Long-form': []}
    for v in wv:
        b['Shorts' if v['dur'] <= 60 else 'Mid' if v['dur'] <= 600 else 'Long-form'].append(v['views'])
    rows = [dict(format=k, count=len(a), avgViews=jsround(mean(a))) for k, a in b.items() if a]
    rows.sort(key=lambda r: -r['avgViews'])
    return dict(rows=rows, best=rows[0]) if rows else None


def tokens(title):
    parts = re.split(r'[\s.,;:!?"\'()\[\]{}<>|/\\\-–—_+=*&^%$#@~`]+', title.lower())
    return [w for w in parts if (len(w) > 3 or (len(w) > 1 and not w.isascii())) and w not in STOP and not w.isdigit()]


def pillars(vids):
    wv = [v for v in vids if v['views'] > 0]
    if len(wv) < 4:
        return []
    ch_avg = mean([v['views'] for v in wv])
    mp = {}
    for i, v in enumerate(wv):
        toks = tokens(v['title'])
        for w in set(toks):
            mp.setdefault(w, set()).add(i)
        for j in range(len(toks) - 1):
            mp.setdefault(toks[j] + ' ' + toks[j + 1], set()).add(i)
    ps = []
    for topic, idx in mp.items():
        if len(idx) < 2:
            continue
        vs = [wv[i] for i in idx]
        av = jsround(mean([v['views'] for v in vs]))
        eng = jsround(mean([(v['likes'] + v['comments']) / v['views'] * 100 for v in vs]) * 100) / 100
        ps.append(dict(topic=topic, count=len(vs), avgViews=av, avgEng=eng,
                       lift=jsround((av / ch_avg - 1) * 100) if ch_avg > 0 else 0, isBigram=' ' in topic))
    big_words = {w for p in ps if p['isBigram'] for w in p['topic'].split(' ')}
    ps = [p for p in ps if p['isBigram'] or p['topic'] not in big_words]
    ps.sort(key=lambda p: (-p['count'], -p['avgViews']))
    return ps[:8]


def deep(vids, now):
    wv = [v for v in vids if v['views'] > 0]
    if len(wv) < 3:
        return None
    views = [v['views'] for v in wv]
    mu = mean(views)
    med = median(views)
    median_views = jsround(med)
    like_rate = jsround(mean([v['likes'] / max(1, v['views']) for v in wv]) * 10000) / 100
    comm_rate = jsround(mean([v['comments'] / max(1, v['views']) for v in wv]) * 10000) / 100
    vel = []
    for v in wv:
        days = max(1.0, (now - v['date']).total_seconds() / 86400) if v['date'] else 1.0
        vel.append((v, v['views'] / days))
    avg_vpd = jsround(mean([x[1] for x in vel]))
    tv = max(vel, key=lambda x: x[1])
    var = mean([(x - mu) ** 2 for x in views])
    cv = math.sqrt(var) / mu if mu > 0 else 0
    consistency = 'Steady' if cv < 0.6 else 'Variable' if cv < 1.2 else 'Spike-driven'
    by_date = sorted([v for v in wv if v['date']], key=lambda v: v['date'], reverse=True)
    half = len(by_date) // 2 or 1
    rec, old = by_date[:half], by_date[-half:]
    ra = jsround(mean([v['views'] for v in rec])) if rec else 0
    oa = jsround(mean([v['views'] for v in old])) if old else 0
    pct = jsround((ra / oa - 1) * 100) if oa > 0 else 0
    trend = 'Growing' if pct > 20 else 'Declining' if pct < -20 else 'Flat'

    def vpd(v):
        return v['views'] / max(1.0, (now - v['date']).total_seconds() / 86400)
    rv = jsround(mean([vpd(v) for v in rec])) if rec else 0
    ov = jsround(mean([vpd(v) for v in old])) if old else 0
    vpct = jsround((rv / ov - 1) * 100) if ov > 0 else 0
    vtrend = 'Growing' if vpct > 20 else 'Declining' if vpct < -20 else 'Flat'
    caution = None
    if vtrend != trend:
        caution = (f'Momentum says {trend} ({pct:+d}% raw views) but age-adjusted velocity says {vtrend} '
                   f'({vpct:+d}% views/day): the newest videos are young, so judge by views/day.')
    bo = sorted([v for v in wv if v['views'] > med * 2.5], key=lambda v: -v['views'])[:3]
    return dict(medianViews=median_views, likeRate=like_rate, commentRate=comm_rate, avgViewsPerDay=avg_vpd,
                topVelocity=dict(title=tv[0]['title'], vpd=jsround(tv[1])), consistency=consistency, cv=jsround(cv * 100) / 100,
                momentum=dict(recentAvg=ra, olderAvg=oa, pct=pct, trend=trend),
                velocity=dict(recentVpd=rv, olderVpd=ov, pct=vpct, trend=vtrend, caution=caution),
                breakouts=[dict(title=v['title'], views=v['views'], multiple=jsround(v['views'] / med * 10) / 10) for v in bo],
                pillars=pillars(vids))


def fmt(n):
    n = int(n or 0)
    return f'{n/1e6:.1f}M' if n >= 1e6 else f'{n/1000:.0f}K' if n >= 1000 else str(n)


def text_report(mx, tp, fp, dp, subs):
    L = []
    if subs:
        L.append(f'Subscribers: {fmt(subs)}  |  avg views / subs: {mx["avgViews"]/subs*100:.1f}%')
    L.append('=== POSTING BEHAVIOUR ===')
    if mx['postsPerMonth'] is not None:
        L.append(f'Frequency: ~{mx["postsPerMonth"]} videos/month (~{mx["postsPerWeek"]}/week); avg gap {mx["avgGapDays"]} days')
        g = mx.get('gapPattern')
        if g:
            L.append(f'Gap pattern (days between posts): min {g["min"]}, median {g["median"]}, max {g["max"]}' + ('  <- bursty: average gap misleads' if g['max'] > 3 * max(g['median'], 1) else ''))
    L.append(f'Most active day: {mx["topDay"]}  |  distribution: {mx["dayDist"]}  |  typical slot: {mx["timeSlot"]}')
    L.append('=== PERFORMANCE ===')
    L.append(f'Avg views {fmt(mx["avgViews"])} | likes {fmt(mx["avgLikes"])} | comments {fmt(mx["avgComments"])} | engagement {mx["avgEngRate"]}% ((likes+comments)/views)')
    if mx['top']:
        t = mx['top']; L.append(f'Top: "{t["title"]}" {fmt(t["views"])} views ({(t["likes"]+t["comments"])/max(1,t["views"])*100:.2f}% eng)')
    if mx['bottom']:
        b = mx['bottom']; L.append(f'Weakest: "{b["title"]}" {fmt(b["views"])} views ({(b["likes"]+b["comments"])/max(1,b["views"])*100:.2f}% eng)')
    d = mx['avgDurSecs']
    L.append(f'=== FORMAT ===\nAvg length {d//60}m {d%60}s | Shorts(<=60s) {mx["shorts"]} | Mid(1-10m) {mx["mids"]} | Long(>10m) {mx["longs"]} of {mx["totalVideos"]}')
    if dp:
        L.append('=== COMPUTED INTELLIGENCE ===')
        m = dp['momentum']
        L.append(f'Growth momentum: {m["trend"]} (recent avg {m["recentAvg"]} vs older {m["olderAvg"]}, {m["pct"]:+d}%)')
        ve = dp['velocity']
        L.append(f'Age-adjusted velocity: {ve["trend"]} (recent half {ve["recentVpd"]} views/day vs older half {ve["olderVpd"]}, {ve["pct"]:+d}%)')
        if ve['caution']:
            L.append('CAUTION: ' + ve['caution'])
        L.append(f'View consistency: {dp["consistency"]} (CV {dp["cv"]}); median {dp["medianViews"]}; velocity {dp["avgViewsPerDay"]} views/day')
        L.append(f'Like rate {dp["likeRate"]}% | comment rate {dp["commentRate"]}%')
        if dp['pillars']:
            L.append('Pillars (topic | avg views | lift): ' + '; '.join(f'{p["topic"]} | {p["avgViews"]} | {p["lift"]:+d}% ({p["count"]} vids)' for p in dp['pillars'][:6]))
        if dp['breakouts']:
            L.append('Breakouts (x median): ' + '; '.join(f'"{b["title"][:50]}" {b["multiple"]}x ({b["views"]})' for b in dp['breakouts']))
    if tp:
        L.append('Title patterns (lift vs channel avg): ' + '; '.join(f'{p["label"]} {p["lift"]:+d}% (n={p["count"]})' for p in tp if p['lift'] > 0))
    if fp:
        L.append('Format avg views: ' + '; '.join(f'{r["format"]} {r["avgViews"]} (n={r["count"]})' for r in fp['rows']) + f'. Best: {fp["best"]["format"]}')
    return '\n'.join(L)


def analyse(vids, now):
    return channel_metrics(vids), title_patterns(vids), format_perf(vids), deep(vids, now)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('file')
    ap.add_argument('--subs', type=int, default=0, help='channel subscriber count (not applied with --group-by)')
    ap.add_argument('--now', default=None, help='reference date YYYY-MM-DD (default: today)')
    ap.add_argument('--format', choices=['json', 'text'], default='text')
    ap.add_argument('--group-by', default=None, metavar='FIELD', help='one report per value of FIELD (e.g. channel)')
    ap.add_argument('--label', default=None, help='name for a single-channel report')
    a = ap.parse_args()
    now = datetime.fromisoformat(a.now) if a.now else datetime.now()
    try:
        vids = load(a.file, now, a.group_by)
    except (OSError, ValueError) as e:
        sys.exit(f'could not read {a.file}: {e}')
    if not vids:
        sys.exit('no videos found in input')
    if a.group_by:
        groups = {}
        for v in vids:
            groups.setdefault(v['group'] or '(no ' + a.group_by + ')', []).append(v)
    else:
        groups = {a.label or 'channel': vids}

    def default(o):
        return o.isoformat() if isinstance(o, datetime) else str(o)
    results, texts = {}, []
    for name, gv in groups.items():
        subs = a.subs if not a.group_by else max([v['subs'] for v in gv] or [0])
        mx, tp, fp, dp = analyse(gv, now)
        results[name] = dict(metrics=mx, titlePatterns=tp, formatPerformance=fp, deep=dp, videos=len(gv))
        head = f'##### {name} ({len(gv)} videos) #####\n' if (a.group_by or a.label) else ''
        texts.append(head + text_report(mx, tp, fp, dp, subs))
        if len(gv) < 10:
            print(f'NOTE: {name}: only {len(gv)} videos - treat trends and patterns as weak signals.', file=sys.stderr)
    if a.format == 'json':
        out = results if a.group_by else dict(label=a.label, **next(iter(results.values())))
        print(json.dumps(out, default=default, ensure_ascii=False, indent=2))
    else:
        print('\n\n'.join(texts))


if __name__ == '__main__':
    main()

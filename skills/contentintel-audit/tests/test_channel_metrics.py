"""Unit tests for scripts/channel_metrics.py (standard library only).

Run from the skill folder:  python3 -m unittest discover -s tests -v
"""
import json
import os
import subprocess
import sys
import tempfile
import unittest
from datetime import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, '..', 'scripts')
sys.path.insert(0, SCRIPT)
import channel_metrics as cm  # noqa: E402

NOW = datetime(2026, 11, 29)


def vid(title='t', views=1000, date='2026-11-01', dur=300, likes=10, comments=1, **kw):
    d = dict(title=title, views=views, likes=likes, comments=comments, dur=dur,
             date=datetime.fromisoformat(date), group=None, subs=0)
    d.update(kw)
    return d


class MedianTests(unittest.TestCase):
    def test_even_count_averages_middle_two(self):
        self.assertEqual(cm.median([10, 20, 30, 40]), 25)

    def test_odd_count(self):
        self.assertEqual(cm.median([5, 1, 3]), 3)

    def test_empty(self):
        self.assertEqual(cm.median([]), 0)

    def test_deep_uses_conventional_median(self):
        vids = [vid(views=v, date=f'2026-11-{i + 1:02d}') for i, v in enumerate([90000, 94000, 100000, 50000])]
        # sorted 50000, 90000, 94000, 100000 -> (90000 + 94000) / 2 = 92000 (old code gave 94000)
        self.assertEqual(cm.deep(vids, NOW)['medianViews'], 92000)


class PostingDayTests(unittest.TestCase):
    def test_tie_is_reported(self):
        # 2026-11-03 and 2026-11-10 are Tuesdays, 2026-11-07 and 2026-11-14 are Saturdays
        vids = [vid(date=d) for d in ('2026-11-03', '2026-11-10', '2026-11-07', '2026-11-14')]
        mx = cm.channel_metrics(vids)
        self.assertEqual(mx['topDay'], 'Tuesday and Saturday tied at 2')
        self.assertEqual(mx['topDays'], ['Tuesday', 'Saturday'])

    def test_single_winner(self):
        vids = [vid(date=d) for d in ('2026-11-03', '2026-11-10', '2026-11-07')]
        mx = cm.channel_metrics(vids)
        self.assertEqual(mx['topDay'], 'Tuesday')
        self.assertEqual(mx['topDayCount'], 2)

    def test_gap_pattern(self):
        vids = [vid(date=d) for d in ('2026-11-01', '2026-11-03', '2026-11-30')]
        g = cm.channel_metrics(vids)['gapPattern']
        self.assertEqual((g['min'], g['max']), (2.0, 27.0))


class VelocityTests(unittest.TestCase):
    def make(self, recent_views, old_views):
        recent = [vid(views=recent_views, date=f'2026-11-{20 + i}') for i in range(4)]
        old = [vid(views=old_views, date=f'2026-01-{10 + i:02d}') for i in range(4)]
        return recent + old

    def test_young_videos_flag_disagreement(self):
        # Recent videos have fewer raw views (Declining) but far more views per day
        d = cm.deep(self.make(recent_views=5000, old_views=20000), NOW)
        self.assertEqual(d['momentum']['trend'], 'Declining')
        self.assertEqual(d['velocity']['trend'], 'Growing')
        self.assertIn('Momentum says Declining', d['velocity']['caution'])
        self.assertIn('views/day', d['velocity']['caution'])

    def test_agreement_has_no_caution(self):
        vids = [vid(views=100000, date=f'2026-01-{10 + i:02d}') for i in range(4)] + \
               [vid(views=100, date=f'2026-11-{1 + i:02d}') for i in range(4)]
        d = cm.deep(vids, NOW)
        self.assertEqual(d['momentum']['trend'], 'Declining')
        self.assertEqual(d['velocity']['trend'], 'Declining')
        self.assertIsNone(d['velocity']['caution'])

    def test_velocity_in_text_report(self):
        vids = self.make(5000, 20000)
        mx, tp, fp, dp = cm.analyse(vids, NOW)
        txt = cm.text_report(mx, tp, fp, dp, 0)
        self.assertIn('Age-adjusted velocity', txt)
        self.assertIn('CAUTION', txt)


class TitlePatternTests(unittest.TestCase):
    def test_negative_framing_matches_plural(self):
        titles = ['5 Money Mistakes', 'One mistake I made', 'Calm budget guide', 'Plain budget talk']
        vids = [vid(title=t, views=1000 * (i + 1), date=f'2026-11-{i + 1:02d}') for i, t in enumerate(titles)]
        neg = [p for p in cm.title_patterns(vids) if p['label'] == 'Negative framing'][0]
        self.assertEqual(neg['count'], 2)

    def test_unrelated_word_not_matched(self):
        self.assertIsNone(dict(cm.PATTERNS)['Negative framing']('Mistaken identity'))


class CliTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.mkdtemp()
        rows = []
        for ch, base in (('Alpha', 1000), ('Beta', 5000)):
            for i in range(5):
                rows.append(dict(channel=ch, title=f'{ch} video {i} budget', views=base + i * 100,
                                 likes=50, comments=5, duration='8:00', published=f'2026-10-{i + 1:02d}T10:00:00Z'))
        self.path = os.path.join(self.tmp, 'all.json')
        with open(self.path, 'w') as f:
            json.dump(rows, f)

    def run_cli(self, *args):
        return subprocess.run([sys.executable, os.path.join(SCRIPT, 'channel_metrics.py'), *args, '--now', '2026-11-29'],
                              capture_output=True, text=True)

    def test_group_by_gives_one_report_per_channel(self):
        r = self.run_cli(self.path, '--group-by', 'channel')
        self.assertEqual(r.returncode, 0, r.stderr)
        self.assertIn('##### Alpha (5 videos) #####', r.stdout)
        self.assertIn('##### Beta (5 videos) #####', r.stdout)

    def test_group_by_json_keys(self):
        r = self.run_cli(self.path, '--group-by', 'channel', '--format', 'json')
        data = json.loads(r.stdout)
        self.assertEqual(set(data), {'Alpha', 'Beta'})
        self.assertEqual(data['Beta']['metrics']['avgViews'], 5200)

    def test_label_names_single_report(self):
        r = self.run_cli(self.path, '--label', 'Me')
        self.assertIn('##### Me (10 videos) #####', r.stdout)

    def test_no_label_no_header(self):
        r = self.run_cli(self.path)
        self.assertNotIn('#####', r.stdout)

    def test_missing_file(self):
        r = self.run_cli(os.path.join(self.tmp, 'nope.json'))
        self.assertNotEqual(r.returncode, 0)


if __name__ == '__main__':
    unittest.main()

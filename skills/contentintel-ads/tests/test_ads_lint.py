import os, sys, unittest
sys.path.insert(0, os.path.join(os.path.dirname(__file__), "..", "scripts"))
import ads_lint as L

def rules(d):
    f, s = L.lint(d)
    return {(x["level"], x["rule"]) for x in f}, s

class T(unittest.TestCase):
    def test_meta_limits(self):
        r, _ = rules({"platform": "meta", "meta": {"headline": ["x" * 28], "description": ["y" * 26], "primary": ["ok text 5"]}})
        self.assertIn(("red", "Over the character limit"), r)
    def test_meta_limits_exact_ok(self):
        r, _ = rules({"platform": "meta", "meta": {"headline": ["x" * 27], "description": ["y" * 25]}})
        self.assertNotIn(("red", "Over the character limit"), r)
    def test_google_limits(self):
        r, s = rules({"platform": "google", "google": {"headlines": ["a" * 31, "b", "c"], "descriptions": ["d" * 91, "e"], "paths": ["p" * 16]}})
        self.assertIn(("red", "Over the character limit"), r)
    def test_rsa_coverage(self):
        r, _ = rules({"platform": "google", "google": {"headlines": ["One", "Two"], "descriptions": ["Only one"]}})
        self.assertIn(("red", "Too few headlines"), r)
        self.assertIn(("red", "Too few descriptions"), r)
    def test_duplicates(self):
        r, _ = rules({"platform": "google", "google": {"headlines": ["Same", "same", "Other"], "descriptions": ["a", "b"]}})
        self.assertIn(("yellow", "Duplicate headlines"), r)
    def test_risky_phrases(self):
        r, _ = rules({"platform": "meta", "meta": {"primary": ["This cures acne. Are you tired of it? Best price!!"]}})
        self.assertIn(("red", "Medical or miracle claim"), r)
        self.assertIn(("yellow", "Possible personal-attribute copy"), r)
        self.assertIn(("yellow", "Repeated punctuation"), r)
    def test_gaming_india_only(self):
        r_in, _ = rules({"platform": "meta", "category": "gaming", "market": "India", "meta": {"primary": ["Play rummy"]}})
        r_us, _ = rules({"platform": "meta", "category": "gaming", "market": "US", "meta": {"primary": ["Play rummy"]}})
        self.assertIn(("red", "Gaming and betting ads"), r_in)
        self.assertNotIn(("red", "Gaming and betting ads"), r_us)
    def test_clean_exit(self):
        _, s = rules({"platform": "meta", "meta": {"primary": ["Runners: 800 km tested, $90, free returns on every pair we sell."], "headline": ["Built for 800 km"]}})
        self.assertEqual(s["red"], 0)
    def test_cli_exit_codes(self):
        self.assertEqual(L.main(["--platform", "meta", "--headline", "x" * 40]), 1)
        self.assertEqual(L.main(["--platform", "meta", "--headline", "Built to last"]), 0)
        self.assertEqual(L.main([]), 2)

class Regression(unittest.TestCase):
    """Found by testing the skill on a real finance ad (round 1 of skill QA)."""
    def test_negated_guarantee_is_not_flagged(self):
        for txt in ["Returns are not guaranteed.", "Past performance is not guaranteed or assured.",
                    "This is not risk-free, it carries market risk", "We never promise assured returns"]:
            r, _ = rules({"platform": "meta", "category": "finance", "disclaimer": "x", "meta": {"primary": [txt]}})
            self.assertNotIn(("red", "Guaranteed or risk-free returns"), r, txt)
    def test_real_guarantee_still_flagged(self):
        for txt in ["Guaranteed 18% returns every year", "Assured returns on every plan", "risk-free investing"]:
            r, _ = rules({"platform": "meta", "category": "finance", "disclaimer": "x", "meta": {"primary": [txt]}})
            self.assertIn(("red", "Guaranteed or risk-free returns"), r, txt)
    def test_insurance_ulip_disclaimer_not_flagged(self):
        t = "Unit-linked plans do not offer guaranteed or assured returns; investment risk is borne by the policyholder."
        r, _ = rules({"platform": "meta", "category": "insurance", "disclaimer": t, "meta": {"primary": ["Protect your family. " + t]}})
        self.assertNotIn(("red", "Guaranteed or risk-free returns"), r)
        self.assertFalse([x for x in r if x[0] == "red" and "Guaranteed" in x[1]])
    def test_disclaimer_in_copy_counts(self):
        r, _ = rules({"platform": "meta", "category": "finance", "meta": {"primary": ["Start a SIP. Mutual fund investments are subject to market risks, read all scheme related documents carefully."]}})
        self.assertNotIn(("yellow", "No disclaimer set"), r)
    def test_missing_disclaimer_still_flagged(self):
        r, _ = rules({"platform": "meta", "category": "finance", "meta": {"primary": ["Start a SIP with 500 rupees a month and watch it grow."]}})
        self.assertIn(("yellow", "No disclaimer set"), r)
    def test_long_primary_with_disclaimer_is_ok(self):
        disc = "Mutual fund investments are subject to market risks, read all scheme related documents carefully."
        body = "Start a SIP with 500 rupees a month. " * 4
        r, _ = rules({"platform": "meta", "category": "finance", "disclaimer": disc, "meta": {"primary": [body.strip() + "\n\n" + disc]}})
        self.assertFalse([x for x in r if x[1].startswith("Longer than")])
    def test_very_long_primary_flagged(self):
        r, _ = rules({"platform": "meta", "meta": {"primary": ["word " * 70]}})
        self.assertIn(("yellow", "Longer than 300 characters"), r)
    def test_output_lists_every_headline(self):
        f, s = L.lint({"platform": "google", "google": {"headlines": ["Alpha one", "Beta two", "Gamma three"], "descriptions": ["Desc one here.", "Desc two here."]}})
        out = L.render(f, s)
        for h in ["Alpha one", "Beta two", "Gamma three", "Desc one here."]:
            self.assertIn(h, out)

if __name__ == "__main__":
    unittest.main()

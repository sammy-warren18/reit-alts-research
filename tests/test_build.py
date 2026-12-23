"""Automatic tests for build.py. Run from the project folder:  python3 -m unittest

They prove the safety rules work, not just that today's data happens to pass:
a typed-in number, a missing source and a number that doesn't add up must all be caught.
"""
import copy, json, sys, unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
import build  # noqa: E402


def raw(key):
    return json.loads((ROOT / "funds" / f"{key}.json").read_text())


class EveryFundPasses(unittest.TestCase):
    def test_all_funds_pass_all_rules(self):
        for key in build.ORDER:
            with self.subTest(fund=key):
                _, problems = build.check(raw(key), quiet=True)
                self.assertEqual(problems, [])

    def test_every_fund_file_is_listed(self):
        files = {p.stem for p in (ROOT / "funds").glob("*.json")}
        self.assertEqual(files, set(build.ORDER))

    def test_every_source_is_a_secure_link_with_a_type(self):
        for key in build.ORDER:
            for name, doc in raw(key)["docs"].items():
                with self.subTest(fund=key, doc=name):
                    self.assertTrue(doc["url"].startswith("https://"))
                    self.assertIn(doc["kind"], build.KINDS)


class RulesCatchMistakes(unittest.TestCase):
    def test_rule_one_catches_a_missing_source(self):
        fund = raw("breit")
        del fund["facts"]["nav"]["doc"]
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("nav: missing doc" in p for p in problems))

    def test_rule_one_catches_blank_source_details(self):
        for field in ("find", "where"):
            fund = raw("breit")
            fund["facts"]["nav"][field] = "  "
            _, problems = build.check(fund, quiet=True)
            self.assertIn(f"nav: missing {field}", problems)

    def test_rule_one_catches_a_document_with_no_link(self):
        fund = raw("breit")
        fund["docs"]["q"]["url"] = ""
        _, problems = build.check(fund, quiet=True)
        self.assertIn("document q: missing url", problems)

    def test_a_missing_number_is_reported_not_a_crash(self):
        fund = raw("breit")
        del fund["facts"]["affo"]["num"]   # a calculated figure depends on this one
        _, problems = build.check(fund, quiet=True)
        self.assertIn("affo: missing num", problems)

    def test_catches_a_displayed_number_that_is_not_the_one_used_in_the_math(self):
        wrong = [("breit", "nav", "$99.9 billion"),    # wrong digits
                 ("breit", "nav", "$57.7 million"),    # right digits, wrong size
                 ("breit", "nav", "$57.8 billion"),    # rounded the wrong way
                 ("breit", "navps", "$14.56"),         # digits swapped
                 ("sreit", "ret", "0.2%"),             # lost its minus sign
                 ("arcc", "nav", "$13.9 million"),
                 ("ocic", "req_pct", "18.6%"),
                 ("cclfx", "small", "under $2,000"),
                 ("cclfx", "nav", "not stated")]
        for key, name, show in wrong:
            with self.subTest(fund=key, fact=name, show=show):
                fund = raw(key)
                fund["facts"][name]["show"] = show
                _, problems = build.check(fund, quiet=True)
                self.assertTrue(any(p.startswith(f"{name}: shows") for p in problems), problems)

    def test_rule_two_catches_a_typed_in_number_in_an_explanation(self):
        fund = raw("breit")
        fund["facts"]["nav"]["plain"] = "The fund is worth 57.7 billion dollars."
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("typed-in number" in p for p in problems))

    def test_rule_two_catches_a_typed_in_number(self):
        fund = raw("breit")
        fund["happened"][0] = "Investors redeemed 56 million shares."
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("typed-in number" in p for p in problems))

    def test_rule_two_catches_a_made_up_fact_name(self):
        fund = raw("ocic")
        fund["headline"] = "OCIC has {imaginary_number} of something"
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("unknown fact" in p for p in problems))

    def test_catches_a_doubled_about(self):
        fund = raw("ocic")
        fund["happened"][0] = "Each investor got about {fillp} of their request."   # the figure already says "about"
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("doubled word" in p for p in problems))

    def test_rule_three_catches_numbers_that_dont_add_up(self):
        fund = raw("breit")
        fund["facts"]["rep_jul"]["num"] += 1_000_000   # monthly buybacks no longer sum to the quarter
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("check failed" in p for p in problems))

    def test_original_data_is_untouched_by_the_tests(self):
        before = raw("breit")
        build.check(copy.deepcopy(before), quiet=True)
        self.assertEqual(before, raw("breit"))


class SourceLinks(unittest.TestCase):
    def test_vague_phrases_open_the_document_without_jumping(self):
        fund = raw("jllipt")
        for phrase in ("67", "Other", "4.6%", "Exit rate"):
            with self.subTest(phrase=phrase):
                url = build.link(fund, {"doc": "q", "find": phrase})
                self.assertEqual(url, fund["docs"]["q"]["url"])

    def test_specific_phrases_jump_to_the_figure(self):
        fund = raw("jllipt")
        for phrase in ("2,273,217", "leverage ratio was 32%", "$8.4 billion"):
            with self.subTest(phrase=phrase):
                self.assertIn("#:~:text=", build.link(fund, {"doc": "q", "find": phrase}))

    def test_a_short_phrase_jumps_once_someone_has_checked_it(self):
        fund = raw("jllipt")
        self.assertIn("#:~:text=", build.link(fund, {"doc": "q", "find": "67", "first": True}))

    def test_catches_a_phrase_made_of_joined_table_cells(self):
        fund = raw("breit")
        fund["facts"]["nav"]["find"] = "Net asset value | 57,742,125"
        _, problems = build.check(fund, quiet=True)
        self.assertTrue(any("nav: find must be text" in p for p in problems))


class PageBuilds(unittest.TestCase):
    def test_database_has_a_row_and_summary_for_every_fund(self):
        funds = [build.check(raw(k), quiet=True)[0] for k in build.ORDER]
        rows = build.database(funds)
        self.assertEqual([r["id"] for r in rows], build.ORDER)
        for f in funds:
            self.assertIn(f'id="v-{f["key"]}"', build.sheet(f))


if __name__ == "__main__":
    unittest.main()

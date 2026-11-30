# ContentIntel skills

> **Do not merge this folder into `main` unless you intend to publish it.** This repository is public and `main` is served by GitHub Pages, so anything merged here becomes downloadable at contentintel.in/skills/ and readable by anyone. The skills contain the project's distilled research. This branch exists as a backup and for review.

16 Claude skills: a hub (`contentintel`) and one per ContentIntel tool. Built from the app's real prompts and the research in `research*.js`, with the research's confidence labels kept (official / practitioner / unverified).

See `INSTALL.md` for the list, install steps and caveats. Each skill folder is a standard skill: `SKILL.md` plus `references/` and optional `scripts/`.

Checks that were run: frontmatter and structure validation on all 16, a secret scan over every file and every packaged archive, a 60-phrase comparison of `contentintel-ads/scripts/ads_lint.py` against the app's rules (0 differences), unit tests for the ads lint script and the channel metrics script (17 each), and end-to-end runs of every skill on a realistic request by a fresh agent following only the skill. Findings were fixed, and the riskiest fixes were re-run. Test data was invented.

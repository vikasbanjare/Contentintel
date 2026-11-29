# ContentIntel skills (16)

One hub skill and one skill per ContentIntel tool, built from the app's real prompts and your research.

| Skill | Use it for |
|---|---|
| `contentintel` | The hub: picks the right tool, holds the shared rules and core research |
| `contentintel-script` | Score and rewrite a script, fix the hook first |
| `contentintel-create` | Topic in, hooks + draft script + titles + thumbnail concepts out |
| `contentintel-ideas` | Ranked content ideas for a niche |
| `contentintel-thumbnail` | Check, A/B, redesign, image-generation prompts |
| `contentintel-title` | Check, rank and rewrite titles |
| `contentintel-caption` | Captions, descriptions, hashtags, chapters, SRT |
| `contentintel-ads` | Meta + Google ads: ideas, copy, visuals/video, compliance, launch plan |
| `contentintel-repurpose` | One piece into blog, thread, email, LinkedIn, community post |
| `contentintel-comments` | Comment mining and reply drafts |
| `contentintel-audit` | Channel / profile strategy audit |
| `contentintel-competitor` | Competitor analysis |
| `contentintel-intel` | What changed recently on each platform |
| `contentintel-platform-iq` | How each platform works and what it rewards |
| `contentintel-playbook` | Thumbnail pattern playbook |
| `contentintel-ask` | Grounded growth Q&A |

## Install in Claude (claude.ai)
Open each `.skill` file and press **Save skill**, or go to Settings > Capabilities > Skills > Upload skill. Install `contentintel` (the hub) plus the tools you use.

## Install in Claude Code
Unzip a `.skill` file (it is a zip) and put the folder in `~/.claude/skills/` (all projects) or `<project>/.claude/skills/` (one project). Restart the session.

## Good to know
- **Research confidence is labelled.** Official, practitioner and unverified claims are kept apart. Several figures in the shared research (for example "78% skip in 2 seconds", CTR lifts) are practitioner numbers with no primary source; the skills say so.
- **Compliance is a drafting aid, not legal advice.** The ads skill separates what was verified on official or regulator pages (India coaching-ad rules, India's ban on real-money gaming ads, Meta special ad categories) from what is prior knowledge. Confirm disclaimers with a lawyer.
- **Tested** on four realistic requests (a shoe ad, a finance ad, a Hinglish reel script, titles plus a thumbnail). Fixes from those runs are included. The other skills were validated for structure and sourcing, not run end to end.
- Scripts (`contentintel-ads/scripts/ads_lint.py`, `contentintel-title/scripts/title_score.py`, `contentintel-script/scripts/overall.py`, `contentintel-audit` and `contentintel-competitor` `channel_metrics.py`, `contentintel-caption/scripts/srt_check.py`) are optional and use only the Python standard library.
- **Keep these private.** They contain your distilled research.

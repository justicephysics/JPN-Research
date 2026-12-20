# Nalanda Integration Notes

JPN-RL and Nalanda should be cross-linked but retain distinct responsibilities. The Nalanda repository is the public-facing digital sanctuary; JPN-RL is the architecture and operating knowledge repository for the connected research lifecycle.

## What was inspected

The `justicephysics/Nalanda` default branch tree was inspected, along with its landing page, Open Repository page, Academic Programme, Knowledge Library, U[H&HU-C | OB, AC]F concept desk, Books and Briefings pages, language gateway, layouts, Human Touch skill, interactive systems explorer, sanitizer test, and GitHub Actions workflow.

Key architecture facts captured in JPN-RL v0.1:
- two public-facing verticals under U[H&HU-C | OB, AC]F;
- a public navigation layer for Books, Briefings, Knowledge Library, Academic Lab, Open Repo, and Languages;
- 38 library interfaces across five groups;
- the eight-question Dot decoding method;
- Conditionₙ(t) as an organizing structure explicitly not described as a universal physical law;
- a conceptual Three.js systems explorer explicitly labelled not a predictive simulation;
- a JPN Human Touch communication skill and HumanOS 2.0 protocol download/archive references.

## Observed repository implementation details

The current Nalanda source tree contains static HTML pages, shared CSS/JavaScript assets, Jekyll configuration/layouts, a Three.js-based explorer, a Markdown communication skill, a Python sanitizer test, protocol documents, and a GitHub Actions workflow. The root landing page is `index.html`; a root `README.md` was not present in the inspected default-branch tree.

### Workflow verification note

The inspected `.github/workflows/inversion_engine.yml` refers to `scripts/debug_pipeline.py`, `scripts/autonomous_engine.py`, `staged_outputs/`, `published/`, `registry.json`, `debug_log.txt`, and `prompt.md`. Those paths were not present in the complete tracked tree listing returned during this inspection. This is a repository-consistency warning, not proof that a workflow run currently fails; verify the workflow's intended inputs and current branch contents before relying on it. The workflow also requests `contents: write` and pushes generated changes to `main`.

The sanitizer script contains a ten-case test suite, but the tests were not executed as part of this repository inspection.

## Reciprocal link proposal

Recommended additions to Nalanda:
1. Add a **JPN Research Lab** link to the primary navigation and footer in `index.html`.
2. Add a prominent link/card on `repository/index.html` beside the existing protocol and GitHub source references.
3. Optionally add a short explanation that Nalanda is the public knowledge hub while JPN-RL maintains the research architecture.

Suggested link:

`https://github.com/justicephysics/JPN-Research-Lab`

See [Cross-Link Snippets](CROSS_LINK_SNIPPETS.md). These are proposals; no Nalanda file has been changed by this package.

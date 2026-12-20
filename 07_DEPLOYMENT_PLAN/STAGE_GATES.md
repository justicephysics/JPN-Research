# Deployment Stage Gates

## Stage 1 — Version Upgrade

Exit criteria:
- [ ] Agent 01 has completed the requested review of all ten audit issues.
- [ ] Category 13 STATEMENT / VIEW has been explicitly assessed.
- [ ] Proposed changes are separated from existing v1.0 decisions.
- [ ] Every decision is approved, rejected, deferred, or left explicitly unresolved.
- [ ] Component version effect is recorded; no component version is advanced by implication.

## Stage 2 — Architecture Deployment

Exit criteria:
- [ ] Three workspaces and responsibility boundaries are implemented.
- [ ] Navigation and authoritative source-of-truth locations are known.
- [ ] Core architecture, instructions, procedures, skills, and templates are installed.
- [ ] Source, Asset, and Data Construction Registry implementation and ID controls are tested.
- [ ] Handoffs preserve IDs, versions, provenance, access rules, and limitations.
- [ ] Access control, backups, retrieval, and correction workflows are tested.
- [ ] End-to-end test: sample source enters RD&A, becomes a registered test asset, passes to ROS for a test investigation, and a sample output package moves through FO&D. Test data must be clearly labelled and must not be mistaken for real research assets.
- [ ] User reviews and approves deployment readiness.

## Stage 3 — Start Work

Only after both prior gates pass:
- [ ] Begin authorized acquisition/generation.
- [ ] Register assets using the approved system.
- [ ] Preserve and organize original material.
- [ ] Use explicit handoff records to JPN-ROS.

A failed gate blocks transition to the next stage; it does not justify bypassing the unresolved item.

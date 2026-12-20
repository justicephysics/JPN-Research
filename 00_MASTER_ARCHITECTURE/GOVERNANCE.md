# Governance and Change Control

## Decision classes

- **Baseline:** explicitly present in a current, identifiable JPN working baseline or source repository.
- **Approved:** explicitly accepted through the project's decision process.
- **Proposed:** a recommendation awaiting decision.
- **Under review:** being cross-examined or compared with alternatives.
- **Unresolved:** insufficient information or no decision yet.
- **Deferred:** intentionally postponed, with a reason.

Do not promote a proposal to an approved baseline by copying it into a document.

## Change request minimum fields

Every material architecture change should record: Change ID; date; proposer; affected component/version; problem; source/evidence; current baseline; options; analysis of benefits, risks, dependencies, and migration; recommended change; approval authority/status; implementation commit; and resulting version.

## Approval discipline

- Routine editorial corrections may be made without changing meaning or architecture, but remain visible in version history.
- Changes to categories, ID systems, source/provenance rules, statuses, agent boundaries, research methods, or data access rules require explicit review and approval.
- Historical baselines must not be overwritten; preserve the prior version and document the transition.
- When a decision is reversed, record both the earlier and later decision and why the reversal occurred.

## Separation of powers

JPN-RD&A does not validate the scientific truth of an asset. JPN-ROS does not rewrite original source material. JPN-FO&D does not alter research findings to improve persuasion or presentation.

# Version Control Rules

Keep these version layers separate:

1. **JPN-RL master architecture version** — the integrated lab architecture.
2. **Component version** — JPN-RD&A, JPN-ROS, JPN-FO&D and their controlled documents.
3. **Asset version** — a specific revision of an individual source/asset identity.
4. **Data construction version** — a repeatable transformation specification and its outputs.
5. **Output/publication version** — a released report, book, briefing, or other deliverable.

A change at one layer does not automatically increment every other layer. IDs identify records; versions identify states of those records. Do not overwrite historical versions. Record change summaries, authorship, dates, rationale, dependencies, and approval status.

The proposed semantic pattern for the master architecture is v0.x during working consolidation and v1.0 only after validation and explicit approval. Component-level conventions must be approved by the component owners and need not be identical if justified.

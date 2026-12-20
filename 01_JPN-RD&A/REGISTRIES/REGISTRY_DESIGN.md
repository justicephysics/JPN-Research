# Registry Design

**Status: Proposed schema for review; no populated registry is created.**

Three related record types are envisaged. Their IDs, mandatory fields, allocation authority, and storage implementation must be formally agreed before operational use.

## 1. Asset Registry

Proposed ID pattern previously suggested: `JRD-A000001`. Validate uniqueness, allocation method, and collision handling before use.

Candidate fields:
- Asset ID; asset name; concise description.
- Primary category; secondary categories (pending decision on assignment rule).
- Source code (`EXT`, `USER`, `INT`, `MIX`).
- Source Registry ID(s), original source reference, and original content/reference.
- Author/creator; acquisition or creation date; language; format.
- Generation method and input IDs, where applicable.
- Asset version; storage location; related Asset IDs.
- License/usage conditions; ownership/custody information; access classification.
- Registration/management status; epistemic status where known, stored as a separate field or linked research classification.
- Limitations, notes, integrity/checksum, backup reference, created/updated timestamps.

## 2. Source Registry

Proposed ID pattern: `JRD-S000001` (not yet approved).

Candidate fields: Source ID; source name; source code/type; author; institution/publisher; publication/acquisition date; exact URL or bibliographic reference; source version; license/terms; access restrictions; verification status; related Asset IDs; context and limitations.

The Source Registry is the central index of source records. Category 10 classifies source/provenance assets. A source may be linked to many assets, and an asset may draw on many sources.

## 3. Data Construction Record

Proposed ID pattern: `JRD-DC000001` (not yet approved).

Candidate fields: construction ID; purpose; output Asset ID; input Asset IDs/Source IDs; selection criteria; processing steps; transformations; calculations; assumptions; exclusions; tools/software and versions; parameters; date/operator; validation checks; limitations; reproducibility instructions; output version.

## ID governance requirements

- A single authoritative allocation mechanism is required before IDs are issued.
- Check for existing IDs and near-duplicates before allocation.
- Never reuse retired IDs; moves do not change identity.
- Distinguish identity from version: an asset retains its Asset ID across revisions, while its version changes.
- Keep source codes (origin classification) distinct from Source IDs (registry identities).
- Record merge/split lineage; never silently erase the old records.

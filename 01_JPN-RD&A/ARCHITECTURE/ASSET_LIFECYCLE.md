# JPN-RD&A Asset Lifecycle

**Status: Working design, subject to Stage 1 review and Stage 2 deployment.**

## Scope

An asset may be an observation, document, statement, dataset, concept record, mathematical expression, event record, connection map, network, feedback record, time/distance record, source record, or constructed dataset. The category system describes asset type; it is not a research workflow.

## Lifecycle outline

1. **Acquire or generate:** record what was received or created, by whom, when, and through what method.
2. **Preserve original:** retain an untouched source copy or stable reference where lawful and technically possible.
3. **Identify:** check existing records for matching IDs, duplicates, versions, and related items.
4. **Classify:** assign one primary category and any meaningful secondary categories, subject to formal adoption of the proposed rule.
5. **Register:** create a traceable metadata record and connect it to source records.
6. **Organize and secure:** record location, access classification, license/usage terms, integrity and backup information.
7. **Retrieve and hand off:** transmit the requested asset version with provenance, status, limitations, and a defined purpose.
8. **Maintain:** update location/version/lifecycle metadata without silently changing the original content.

## Generated assets

For an internally generated or transformed asset, record the inputs, methods, transformations, assumptions, software/tools, parameter choices, date, output version, and limitations. Preserve input assets independently. A generated output must not be described as independently observed evidence unless it actually is.

## Duplicate handling

Do not silently delete a duplicate. Link it to the canonical record, record why it is considered a duplicate, retain its origin and any distinct metadata, and obtain review before merging records. Never reuse retired identifiers.

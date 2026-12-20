# Agent Interaction Protocol

## Principle

Three workspaces cooperate through explicit, versioned handoffs. A request or handoff must state what is being transferred, why, to whom, and what action is expected.

## Standard route

`JPN-RD&A → JPN-ROS → JPN-FO&D`

Feedback loops:
- JPN-ROS requests missing or better source assets from JPN-RD&A.
- JPN-FO&D returns scientific gaps, unsupported claims, or changed interpretation requests to JPN-ROS.
- JPN-FO&D requests missing source/provenance records through JPN-ROS or directly via an explicit JPN-RD&A request.
- JPN-ROS may return a constructed dataset or new asset request to JPN-RD&A with a documented specification.

## Mandatory safeguards

- Never silently change an asset's original content or ID.
- Never infer that registration means validation.
- Never infer that a polished output means research has been validated.
- Do not discard a failed test, negative result, or contradiction to simplify handoff.
- Keep access controls and licenses attached to every transfer.
- A receiving workspace acknowledges receipt and flags missing metadata.

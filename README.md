# JPN Research Lab (JPN-RL)

**Justice Physics, Nalanda (JPN)** · **MOF: I→G — Manifesto of Flourish: Individual to Global**

> Research in depth. Explain simply. Visualize where it helps.

**Architecture status:** `v0.1 — Consolidated Working Baseline`  
**Repository status:** Initial architecture package; operational deployment is not yet complete.

JPN Research Lab is the research architecture and operating knowledge system of Justice Physics, Nalanda. It documents how research inputs are acquired or generated, registered, investigated, validated, transformed into outputs, and delivered. It is designed to preserve a traceable path from a research question to its conclusion.

## Relationship to Nalanda

JPN-RL is complementary to the public-facing [Justice Physics, Nalanda digital sanctuary](https://github.com/justicephysics/Nalanda), not a replacement for it. Nalanda currently presents the public knowledge experience: human-centred books and briefings, an academic knowledge library, a programme/research interface, an open-repository page, multilingual access, and an interactive systems explorer. JPN-RL maintains the research-lifecycle architecture behind that ecosystem.

- Public knowledge hub: [justicephysics/Nalanda](https://github.com/justicephysics/Nalanda)
- Research architecture: [justicephysics/JPN-Research-Lab](https://github.com/justicephysics/JPN-Research-Lab)

## Governing orientation

Nalanda identifies **U[H&HU-C | OB, AC]F — Unified [Human and Humanity-Centric | Outcome-Based, Academy-Centric] Framework** as JPN's canonical governing framework and methodological axiom. It connects human and humanity-centred purpose (H&HU-C), observable human outcomes (OB), and formal academic inquiry (AC). Academic claims still require disciplinary evidence, testing, and falsification. A JPN working framework is not automatically an established scientific law.

The research purpose is to investigate, understand, decode, evaluate, and improve the systems governing human life and development, from the individual to the global level.

## Three connected workspaces

| Workspace | Name | Responsibility | Boundary |
|---|---|---|---|
| Agent 01 | **JPN-RD&A** — JPN Raw Data & Assets | Acquire or generate, identify, classify, register, preserve, organize, and make source material and assets retrievable. | `SOURCE → REGISTER` |
| Agent 02 | **JPN-ROS** — JPN Research Operating System | Investigate questions, variables, mechanisms, relationships, competing explanations, evidence, and outcomes; validate claims and models. | `INVESTIGATE → VALIDATE` |
| Agent 03 | **JPN-FO&D** — JPN Final Output & Delivery | Produce, communicate, publish, distribute, and deliver outputs based on traceable research records. | `PRODUCE → DELIVER` |

**End-to-end lifecycle:** `SOURCE → REGISTER → INVESTIGATE → VALIDATE → PRODUCE → DELIVER`.

These are distinct, interconnected workspaces—not interchangeable roles. Handoffs must preserve source identity, provenance, versions, epistemic status, limitations, and the action requested. ChatGPT Projects are workspaces; they do not automatically function as autonomous agents or synchronized databases. Explicit handoffs and a shared source of truth are required.

## Repository map

- [00 — Master Architecture](00_MASTER_ARCHITECTURE/README.md)
- [01 — JPN-RD&A](01_JPN-RD&A/README.md)
- [02 — JPN-ROS](02_JPN-ROS/README.md)
- [03 — JPN-FO&D](03_JPN-FO&D/README.md)
- [04 — Shared Protocols](04_SHARED_PROTOCOLS/README.md)
- [05 — Research Principles](05_RESEARCH_PRINCIPLES/README.md)
- [06 — Decision Register](06_DECISION_REGISTER/README.md)
- [07 — Deployment Plan](07_DEPLOYMENT_PLAN/README.md)
- [Nalanda integration notes](08_NALANDA_INTEGRATION/README.md)

A directory's presence does not mean its contents have been approved or deployed. Each item carries a status label. No real-world asset records are created in this initial architecture package.

## Research integrity

1. Preserve original content and provenance; keep source material separate from analysis.
2. Separate registration/management status from evidence or epistemic status.
3. Distinguish established science, observed evidence, derived calculations, logical inference, working concepts, hypotheses, alternative explanations, and open questions.
4. Do not silently rewrite, merge, correct, reinterpret, or upgrade a source statement.
5. Record methods, inputs, transformations, assumptions, tools, versions, limitations, and negative findings.
6. Preserve disagreement and invite independent criticism.
7. Evaluate actual human consequences; presentation is not validation.
8. Treat conclusions as provisional, reviewable, and versioned.

## Versioning and approval

The JPN-RL master architecture version is independent of each component's version and each asset's version. `v0.1` is a consolidated working baseline, not a declaration that every proposal has been ratified. Component versions such as JPN-RD&A v1.0 or JPN-ROS v1.3 remain separately identified. See [Version History](00_MASTER_ARCHITECTURE/VERSION_HISTORY.md), [Architecture Status](00_MASTER_ARCHITECTURE/ARCHITECTURE_STATUS.md), and the [Decision Register](06_DECISION_REGISTER/README.md).

## License

No repository-wide reuse license has been selected in this initial package. Do not assume that public visibility grants permission to reuse content. See [License Status](00_MASTER_ARCHITECTURE/LICENSE_STATUS.md).


## Shared visual design charter

This repository follows the JPN ecosystem colour standard in [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md). The canonical semantic tokens are maintained in `assets/css/jpn-design-tokens.css` and must remain functionally identical to the copy in the Nalanda repository. Repository-specific layouts may vary; shared colour roles may not.

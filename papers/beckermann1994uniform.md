---
id: beckermann1994uniform
title: "Beckermann & Labahn (1994) — Fast minimal approximant bases (PM-Basis)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [massey1969shift]
submissions: []
relations:
  - { rel: motivates, target: papers/giorgi2003complexity.md }
  - { rel: motivates, target: papers/jeannerod2018approximant.md }
---

# Beckermann & Labahn (1994) — Fast minimal approximant bases (PM-Basis)

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Bernhard Beckermann, George Labahn
- **Venue:** *SIAM Journal on Matrix Analysis and Applications 15(3), 804-823* (1994)
- **Identifiers:** DOI `10.1137/S0895479892230031`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 3-5 (pp. 809-821):** Introduces order bases (sigma-bases) and the divide-and-conquer algorithm computing minimal matrix Pade approximants of order sigma in O~(m^3 sigma) operations.

## What Transfers vs. What Breaks Here

- **Transfers:** Supplies the exact divide-and-conquer shift-invariant approximant-basis recurrence used verbatim in deterministic block-Wiedemann and Toeplitz inversion.
- **Breaks / Caveats:** Requires Giorgi-Jeannerod-Villard (2003) / Jeannerod-Neiger-Villard (2018) to reach O~(m^omega d).

---
id: bostan2003tellegen
title: "Bostan, Lecerf & Schost (2003) — Transposition principle for bilinear & dual evaluation maps"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [burgisser1997algebraic]
submissions: []
relations:
  - { rel: motivates, target: leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md }
  - { rel: motivates, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
---

# Bostan, Lecerf & Schost (2003) — Transposition principle for bilinear & dual evaluation maps

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Alin Bostan, Gregoire Lecerf, Eric Schost
- **Venue:** *Proceedings of ISSAC 2003, ACM, 37-44* (2003)
- **Identifiers:** DOI `10.1145/860854.860870`
- **Domain:** `arithmetic` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 2-4 (pp. 38-43):** Systematizes the transposition principle (Tellegen's principle) for algebraic circuits: any linear map L : K^n -> K^m computable in T operations has a transposed map L^T : K^m -> K^n computable in T + O(n + m) operations, yielding fast modular composition, power-projection, and dual multiplication.

## What Transfers vs. What Breaks Here

- **Transfers:** Automatically yields transposed bilinear contractions and dual power-projection maps in O(T) time and space.
- **Breaks / Caveats:** Does not automatically invert an unstructured left-inverse matrix Psi without first factoring Psi into structured maps.

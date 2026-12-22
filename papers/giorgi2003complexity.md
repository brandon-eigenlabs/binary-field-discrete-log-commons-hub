---
id: giorgi2003complexity
title: "Giorgi, Jeannerod & Villard (2003) — O~(m^omega d) polynomial matrix approximants"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [beckermann1994uniform, strassen1969gaussian]
submissions: []
relations:
  - { rel: extends, target: papers/beckermann1994uniform.md }
  - { rel: motivates, target: papers/jeannerod2018approximant.md }
  - { rel: motivates, target: papers/zhou2012nullspace.md }
---

# Giorgi, Jeannerod & Villard (2003) — O~(m^omega d) polynomial matrix approximants

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Pascal Giorgi, Claude-Pierre Jeannerod, Gilles Villard
- **Venue:** *Proceedings of ISSAC 2003, ACM, 135-142* (2003)
- **Identifiers:** DOI `10.1145/860854.860889`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorems 2.4 & 3.1 (pp. 137-140):** Accelerates Beckermann-Labahn minimal approximant bases (PM-Basis) to O~(m^omega d) field operations via fast polynomial matrix multiplication.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly supplies the PM-Basis recursion achieving O~(m^omega d) deterministic runtime and O~(m^2 d) space.
- **Breaks / Caveats:** Needs Jeannerod-Neiger-Villard (2018) for sharp shifted-degree bounds.

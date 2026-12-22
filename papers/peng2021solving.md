---
id: peng2021solving
title: "Peng & Vempala (2021) — Solving sparse linear systems faster than matrix multiplication"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [eberly2007faster]
submissions: []
relations:
  - { rel: extends, target: papers/eberly2007faster.md }
  - { rel: motivates, target: papers/casacuberta2022faster.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Peng & Vempala (2021) — Solving sparse linear systems faster than matrix multiplication

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Richard Peng, Santosh Vempala
- **Venue:** *Proceedings of SODA 2021, SIAM, 504-521 (arXiv:2007.10254)* (2021)
- **Identifiers:** DOI `10.1137/1.9781611976465.31` · arXiv `2007.10254`
- **Domain:** `linear-algebra` · **Transfer Status:** `context-only`

## Key Locators & Claims

- **Theorem 1.1 & Section 2 (arXiv:2007.10254):** Solves O~(N)-sparse, poly(N)-conditioned linear systems over R in O(N^2.331645) bit operations (strictly beating O(N^omega) for all omega > 2) via randomized block Krylov and recursive low-displacement-rank Hankel solvers.

## What Transfers vs. What Breaks Here

- **Transfers:** Establishes the exact algorithmic lineage connecting finite-field block Krylov (EGGSV 2007) to modern sub-omega sparse solvers (Casacuberta-Kyng 2022).
- **Breaks / Caveats:** Even for O~(N)-sparse matrices, N^2.331645 = n^9.3266 is strictly dominated by both (8, 4) and (6.589, 6) at N = n^4.

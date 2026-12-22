---
id: kaltofen1991wiedemann
title: "Kaltofen & Saunders (1991) — Randomized preconditioning for Wiedemann's sparse solver"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [wiedemann1986solving, massey1969shift]
submissions: []
relations:
  - { rel: extends, target: papers/wiedemann1986solving.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Kaltofen & Saunders (1991) — Randomized preconditioning for Wiedemann's sparse solver

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Erich Kaltofen, B. David Saunders
- **Venue:** *Applied Algebra, Algebraic Algorithms and Error-Correcting Codes (AAECC-9), LNCS 539, Springer, 29-38* (1991)
- **Identifiers:** DOI `10.1007/3-540-54522-0_93`
- **Domain:** `linear-algebra` · **Transfer Status:** `context-only`

## Key Locators & Claims

- **Theorems 1-3 (pp. 31-36):** Proves that diagonal/Toeplitz preconditioning makes Wiedemann's black-box sparse solver certify rank and solve singular systems over arbitrary finite fields in O~(N * mu) operations and O(N) space.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly supplies Las Vegas rank certification and singular-system solving in O(N) space for any N << n^4 system (Direction 3).
- **Breaks / Caveats:** Blocked by the Edition 008 Black-Box Sparse Quadratic Wall whenever N = Theta(n^4).

---
id: coppersmith1994solving
title: "Coppersmith (1994) — Block Wiedemann algorithm over GF(2)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [wiedemann1986solving]
submissions: []
relations:
  - { rel: extends, target: papers/wiedemann1986solving.md }
  - { rel: motivates, target: papers/kaltofen1995analysis.md }
  - { rel: motivates, target: papers/eberly2007faster.md }
---

# Coppersmith (1994) — Block Wiedemann algorithm over GF(2)

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Don Coppersmith
- **Venue:** *Mathematics of Computation 62(205), 333-350* (1994)
- **Identifiers:** DOI `10.2307/2153413`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 2-5 (pp. 335-347):** Generalizes Wiedemann's algorithm to m x n block projections X^T A^k Y of length N/m + N/n + O(1), reducing Krylov sequence depth by a factor of block size at the cost of matrix Padé / approximant basis recovery.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly supplies the block-Krylov / Hankel projection framework powering Zhang's deterministic kernel solver K (via Jeannerod-Neiger-Villard PM-Basis) and EGGSV's sparse block projections.
- **Breaks / Caveats:** On a fixed-tape sequential machine with O(N)-cost matvecs, blocking into B vectors writes K * B * N = N^2 bits and cannot beat T = 8 on N = q^2 = n^4.

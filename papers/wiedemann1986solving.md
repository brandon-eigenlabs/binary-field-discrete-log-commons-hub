---
id: wiedemann1986solving
title: "Wiedemann (1986) — Solving sparse linear equations over finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: motivates, target: papers/coppersmith1994solving.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Wiedemann (1986) — Solving sparse linear equations over finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Douglas H. Wiedemann
- **Venue:** *IEEE Transactions on Information Theory 32(1), 54-62* (1986)
- **Identifiers:** DOI `10.1109/TIT.1986.1057137`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections II-IV (pp. 55-60):** Solves an N x N sparse linear system over a finite field F in O(N) matrix-vector products and O(N) field elements of storage using scalar Krylov projections u^T A^k b and Berlekamp-Massey minimal polynomial recovery.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly motivates low-space Krylov condensers (leads/sub-n8-space-krylov-condenser.md) and establishes the exact O(N^2) black-box baseline for sparse N x N solvers.
- **Breaks / Caveats:** Cannot beat (8, 4) on Zhang's N = q^2 = n^4 system without shrinking N or exploiting algebraic structure beyond black-box matvecs.

---
id: kaltofen1995analysis
title: "Kaltofen (1995) — Analysis of Coppersmith's block Wiedemann algorithm"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [coppersmith1994solving]
submissions: []
relations:
  - { rel: extends, target: papers/coppersmith1994solving.md }
  - { rel: motivates, target: papers/villard1997further.md }
---

# Kaltofen (1995) — Analysis of Coppersmith's block Wiedemann algorithm

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Erich Kaltofen
- **Venue:** *Mathematics of Computation 64(210), 777-806* (1995)
- **Identifiers:** DOI `10.1090/S0025-5718-1995-1287668-3`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorems 1-3 (pp. 784-798):** Provides the first rigorous probabilistic analysis of Coppersmith's block Wiedemann algorithm over arbitrary finite fields via matrix generating-polynomial recovery and Schur-complement rank bounds.

## What Transfers vs. What Breaks Here

- **Transfers:** Supplies rigorous Las Vegas success-probability tools for randomized block projections when designing multi-row or block-Krylov condensers.
- **Breaks / Caveats:** Does not overcome the Omega(N^2) sequential work barrier when applied as a black box to Zhang's N = q^2 = n^4 matrix.

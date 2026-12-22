---
id: kaltofen2005determinants
title: "Kaltofen & Villard (2005) — Baby-step/giant-step space-time tradeoffs for determinants"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [coppersmith1994solving, kaltofen1995analysis, villard1997further, storjohann2003highorder]
submissions: []
relations:
  - { rel: extends, target: papers/kaltofen1995analysis.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
  - { rel: motivates, target: overview/03-literature-map-and-transfer-matrix.md }
---

# Kaltofen & Villard (2005) — Baby-step/giant-step space-time tradeoffs for determinants

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Erich Kaltofen, Gilles Villard
- **Venue:** *computational complexity 13(3-4), 91-130* (2005)
- **Identifiers:** DOI `10.1007/s00037-004-0185-3`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 3-6 (pp. 99-125):** Combines baby-step/giant-step Krylov projections with fast rectangular matrix multiplication and high-order lifting to establish sub-cubic determinant and linear-system space-time tradeoffs.

## What Transfers vs. What Breaks Here

- **Transfers:** Supplies rigorous Las Vegas and deterministic baby-step/giant-step Krylov balancing techniques.
- **Breaks / Caveats:** Cannot break T < 8 on Zhang's N = n^4 system without structured operator-algebra compression.

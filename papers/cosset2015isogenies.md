---
id: cosset2015isogenies
title: "Cosset & Robert (2015) — Polynomial-time (l, l)-isogenies on genus-2 Jacobians"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [gaudry2007theta]
submissions: []
relations:
  - { rel: extends, target: papers/gaudry2007theta.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Cosset & Robert (2015) — Polynomial-time (l, l)-isogenies on genus-2 Jacobians

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Romain Cosset, Damien Robert
- **Venue:** *Mathematics of Computation 84(294), 1953-1975* (2015)
- **Identifiers:** DOI `10.1090/S0025-5718-2014-02899-8`
- **Domain:** `elliptic-curves` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1 & Sections 3-5 (pp. 1955-1972):** Computes explicit (l, l)-isogenies between principally polarized abelian surfaces (genus-2 Jacobians) in polynomial time O~(l^2) via theta-null coordinates.

## What Transfers vs. What Breaks Here

- **Transfers:** Shows how high-degree isogenies on abelian surfaces stay polynomial time when represented in projective Kummer/theta coordinates.
- **Breaks / Caveats:** A cyclic degree-d étale cover for F_{q^d} requires a non-principally-polarized cyclic quotient or Weil-restriction construction rather than an (l, l) isogeny.

---
id: pila1990frobenius
title: "Pila (1990) — Deterministic polynomial-time point counting on abelian varieties"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [schoof1985elliptic, tate1966endomorphisms]
submissions: []
relations:
  - { rel: extends, target: papers/schoof1985elliptic.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Pila (1990) — Deterministic polynomial-time point counting on abelian varieties

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Jonathan Pila
- **Venue:** *Mathematics of Computation 55(192), 745-763* (1990)
- **Identifiers:** DOI `10.1090/S0025-5718-1990-1035941-X`
- **Domain:** `elliptic-curves` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorem A & Sections 2-4 (pp. 746-760):** Extends Schoof's algorithm to compute the characteristic polynomial of Frobenius of any fixed-dimension abelian variety (including genus-2 Jacobians) deterministically in time (log q)^{O(1)}.

## What Transfers vs. What Breaks Here

- **Transfers:** Certifies that finding and verifying a binary genus-2 curve with d | |J_C(F_q)| adds negligible poly(log n) cost per candidate curve.
- **Breaks / Caveats:** Point counting alone does not avoid searching over O(q^3) isomorphism classes unless coupled with an explicit construction or random sampling (Las Vegas).

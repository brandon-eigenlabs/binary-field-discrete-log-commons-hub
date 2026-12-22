---
id: joux2016nearly
title: "Joux & Pierrot (2016) — Nearly sparse linear algebra for discrete logarithms"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [wiedemann1986solving, coppersmith1994solving, joux2014precomputation]
submissions: []
relations:
  - { rel: extends, target: papers/wiedemann1986solving.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Joux & Pierrot (2016) — Nearly sparse linear algebra for discrete logarithms

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Antoine Joux, Cecile Pierrot
- **Venue:** *Contemporary Developments in Finite Fields and Applications, World Scientific, 119-144* (2016)
- **Identifiers:** DOI `10.1142/9789814719261_0008`
- **Domain:** `linear-algebra` · **Transfer Status:** `context-only`

## Key Locators & Claims

- **Sections 2-4 (pp. 122-140):** Analyzes iterative Krylov/Wiedemann solvers when a sparse discrete-log matrix contains a small number of dense rows/columns or structured heavy blocks.

## What Transfers vs. What Breaks Here

- **Transfers:** Shows how a few dense columns or boundary rows can be handled in O(N) matvec time without blowing up memory.
- **Breaks / Caveats:** Still subject to our Edition 008 Black-Box Sparse Quadratic Wall whenever N = Theta(n^4).

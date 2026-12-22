---
id: coppersmith1984fast
title: "Coppersmith (1984) — Fast evaluation of logarithms in fields of characteristic two"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [pohlig1978improved]
submissions: []
relations:
  - { rel: motivates, target: papers/adleman1999ffs.md }
  - { rel: motivates, target: papers/joux2014index.md }
  - { rel: motivates, target: overview/03-literature-map-and-transfer-matrix.md }
---

# Coppersmith (1984) — Fast evaluation of logarithms in fields of characteristic two

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Don Coppersmith
- **Venue:** *IEEE Transactions on Information Theory IT-30(4), 587-594* (1984)
- **Identifiers:** DOI `10.1109/TIT.1984.1056941`
- **Domain:** `discrete-log` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections II-IV (pp. 588-593):** Introduces the first L(1/3) subexponential discrete logarithm algorithm in F_{2^n} by exploiting the Frobenius squaring map x -> x^{2^k} to generate low-degree smooth polynomial relations.

## What Transfers vs. What Breaks Here

- **Transfers:** Demonstrates how characteristic-2 Frobenius linearity compresses relation degrees — the distant ancestor of Frobenius-representation and elliptic-translation presentations.
- **Breaks / Caveats:** L(1/3) smoothness probability and heuristic relation independence cannot transfer to unconditional polynomial-time fixed-tape algorithms.

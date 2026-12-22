---
id: shoup1990irreducible
title: "Shoup (1990) — Deterministic & Las Vegas construction of irreducible polynomials"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: motivates, target: papers/lenstra1991isomorphisms.md }
  - { rel: motivates, target: papers/couveignes2013fast.md }
---

# Shoup (1990) — Deterministic & Las Vegas construction of irreducible polynomials

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Victor Shoup
- **Venue:** *Mathematics of Computation 54(189), 435-447* (1990)
- **Identifiers:** DOI `10.1090/S0025-5718-1990-0993933-0`
- **Domain:** `arithmetic` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorems 2.1 & 4.1 (pp. 437-445):** Constructs an irreducible polynomial of degree n over F_p deterministically in O~(p^{1/2} n^4) operations — unconditionally polynomial time O~(n^4) in fixed characteristic p = 2.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly certifies deterministic construction of auxiliary base fields F_q = F_{2^m} and subfields.
- **Breaks / Caveats:** Standalone field construction only.

---
id: storjohann2003highorder
title: "Storjohann (2003) — High-order p-adic lifting and integrality certification"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [dixon1982exact, strassen1969gaussian]
submissions: []
relations:
  - { rel: extends, target: papers/dixon1982exact.md }
  - { rel: motivates, target: papers/storjohann2005shifted.md }
  - { rel: motivates, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
---

# Storjohann (2003) — High-order p-adic lifting and integrality certification

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Arne Storjohann
- **Venue:** *Journal of Symbolic Computation 36(3-4), 613-648* (2003)
- **Identifiers:** DOI `10.1016/S0747-7171(03)00097-X`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 3-7 (pp. 617-642):** Introduces double-plus-one high-order p-adic lifting (quadratic/binary jumping via powers of A^{-1} mod X^{2^k}), achieving O~(n^omega log ||A||) exact rational system solving and integrality certification.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly supplies the binary-jump doubling recurrence X_{k+1} = X_k + 2^{2^k} (...) for sub-quadratic 2-adic lifting.
- **Breaks / Caveats:** Standard dense high-order lifting uses O(N^2) space, which is why our Las Vegas work requires structured O(N)-space algebra compression.

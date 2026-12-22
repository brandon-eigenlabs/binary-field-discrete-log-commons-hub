---
id: joux2014precomputation
title: "Joux & Pierrot (2014) — Simplified Frobenius-Representation Precomputation"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [joux2014index, barbulescu2014heuristic]
submissions: []
relations:
  - { rel: extends, target: papers/joux2014index.md }
  - { rel: motivates, target: leads/transitive-association-scheme-and-equivariant-incidences.md }
---

# Joux & Pierrot (2014) — Simplified Frobenius-Representation Precomputation

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Antoine Joux, Cecile Pierrot
- **Venue:** *Advances in Cryptology - ASIACRYPT 2014, LNCS 8873, Springer, 378-397* (2014)
- **Identifiers:** DOI `10.1007/978-3-662-45611-8_20`
- **Domain:** `discrete-log` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 3-5 (pp. 382-394):** Reduces the precomputation linear-algebra complexity of Frobenius-representation DLP from O(q^6) down to O(q^4) or better using structured polynomial relations over F_{q^2}.

## What Transfers vs. What Breaks Here

- **Transfers:** Supplies explicit sparse PGL_2(F_q)-structured relation families over F_{q^2} with low row weight for exact rank and Bose-Mesner testing.
- **Breaks / Caveats:** Lacks an unconditional mod-L^2 orthogonal witness certifying rank N - 1 modulo an arbitrary unfactored cofactor L.

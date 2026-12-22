---
id: couveignes2013fast
title: "Couveignes & Lercier (2013) — Fast construction of irreducible polynomials over finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [couveignes2009elliptic, shoup1990irreducible, waterhouse1969abelian]
submissions: []
relations:
  - { rel: extends, target: papers/couveignes2009elliptic.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Couveignes & Lercier (2013) — Fast construction of irreducible polynomials over finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Jean-Marc Couveignes, Reynald Lercier
- **Venue:** *Israel Journal of Mathematics 194(1), 77-105* (2013)
- **Identifiers:** DOI `10.1007/s11856-012-0070-8` · arXiv `0905.1642`
- **Domain:** `elliptic-curves` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1 & Sections 2-5 (pp. 78-102):** Constructs irreducible polynomials of degree d over F_q in quasi-linear randomized time d^{1+o(1)} (log q)^{5+o(1)} using elliptic curves and Artin-Schreier / Kummer towers.

## What Transfers vs. What Breaks Here

- **Transfers:** Provides fast Las Vegas field-extension construction and elliptic-period tools reusable in polynomial-time finite-field presentations.
- **Breaks / Caveats:** Requires pairing with a certified linear-relation system to compute discrete logarithms.

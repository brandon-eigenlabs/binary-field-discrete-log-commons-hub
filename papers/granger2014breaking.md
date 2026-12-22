---
id: granger2014breaking
title: "Granger, Kleinjung & Zumbragel (2014) — Breaking '128-bit Secure' Supersingular Binary Curves"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [gologlu2013ffs, joux2014index, barbulescu2014heuristic]
submissions: []
relations:
  - { rel: extends, target: papers/gologlu2013ffs.md }
  - { rel: motivates, target: papers/granger2018discrete.md }
---

# Granger, Kleinjung & Zumbragel (2014) — Breaking '128-bit Secure' Supersingular Binary Curves

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Robert Granger, Thorsten Kleinjung, Jens Zumbragel
- **Venue:** *Advances in Cryptology - CRYPTO 2014, LNCS 8617, Springer, 126-145* (2014)
- **Identifiers:** DOI `10.1007/978-3-662-44381-1_8` · IACR ePrint `2014/119`
- **Domain:** `discrete-log` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 2-4 (pp. 129-141):** Develops the on-the-fly degree-2 elimination and twisted Kummer representation in characteristic 2, computing record binary-field discrete logarithms in F_{2^{4892}} and F_{2^{4404}}.

## What Transfers vs. What Breaks Here

- **Transfers:** Provides concrete characteristic-2 field presentations and linear-relation diagnostics for Direction 2A experiments.
- **Breaks / Caveats:** No unconditional worst-case or Las Vegas polynomial-time proof without eliminating the quasi-polynomial descent phase.

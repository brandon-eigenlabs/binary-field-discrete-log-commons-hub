---
id: massey1969shift
title: "Massey (1969) — Berlekamp-Massey minimal linear recurrence synthesis"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: motivates, target: papers/wiedemann1986solving.md }
  - { rel: motivates, target: papers/beckermann1994uniform.md }
---

# Massey (1969) — Berlekamp-Massey minimal linear recurrence synthesis

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** James L. Massey
- **Venue:** *IEEE Transactions on Information Theory IT-15(1), 122-127* (1969)
- **Identifiers:** DOI `10.1109/TIT.1969.1054260`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections II-III (pp. 123-126):** Presents the Berlekamp-Massey algorithm finding the shortest linear feedback shift register (minimal polynomial) of a sequence of length 2N in O(N^2) operations (later accelerated to O~(N) via half-GCD).

## What Transfers vs. What Breaks Here

- **Transfers:** Underlies scalar Krylov minimal-polynomial recovery in O~(N) time and O(N) space.
- **Breaks / Caveats:** Sequential scalar Krylov generation still costs N matvecs.

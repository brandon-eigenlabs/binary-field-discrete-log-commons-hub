---
id: villard1997further
title: "Villard (1997) — Further analysis of Coppersmith's block Wiedemann algorithm"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [coppersmith1994solving, kaltofen1995analysis]
submissions: []
relations:
  - { rel: extends, target: papers/kaltofen1995analysis.md }
  - { rel: motivates, target: papers/eberly2007faster.md }
---

# Villard (1997) — Further analysis of Coppersmith's block Wiedemann algorithm

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Gilles Villard
- **Venue:** *Proceedings of ISSAC 1997, ACM, 32-39* (1997)
- **Identifiers:** DOI `10.1145/258726.258741`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorems 2.3 & 3.1 (pp. 34-37):** Tightens the degree bounds and invariant-factor recovery conditions for Coppersmith's block Wiedemann algorithm, proving exact conditions under which block projections preserve full Smith/Frobenius structure.

## What Transfers vs. What Breaks Here

- **Transfers:** Exact invariant-factor preservation bounds inform how many independent row projections k = O(1) suffice to eliminate accidental prime rank drops in multi-row embeddings.
- **Breaks / Caveats:** Cannot bypass the O(N^2) sequential work floor without algebraic multiplication inside S or dimension reduction N << n^4.

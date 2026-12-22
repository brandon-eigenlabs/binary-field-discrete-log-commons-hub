---
id: eberly2006sparse
title: "Eberly et al. (2006) — Solving sparse rational linear systems"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [dixon1982exact, storjohann2005shifted, coppersmith1994solving]
submissions: []
relations:
  - { rel: extends, target: papers/dixon1982exact.md }
  - { rel: extends, target: papers/storjohann2005shifted.md }
  - { rel: motivates, target: papers/eberly2007faster.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Eberly et al. (2006) — Solving sparse rational linear systems

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Wayne Eberly, Mark Giesbrecht, Pascal Giorgi, Arne Storjohann, Gilles Villard
- **Venue:** *Proceedings of ISSAC 2006, ACM, 63-70 (arXiv:cs/0603082)* (2006)
- **Identifiers:** DOI `10.1145/1145768.1145785` · arXiv `cs/0603082`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 2-4 (pp. 64-69):** Combines block-Krylov Hankel projections with p-adic lifting to solve sparse N x N rational linear systems in sub-cubic bit complexity O~(N^(2.5)) (for O~(N)-sparse matrices), outperforming dense O~(N^(omega+1)) lifting.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly informs space-time tradeoffs for medium-space deterministic/Las Vegas rational lifting and becomes strictly frontier-beating if Direction 3 reduces N <= n^(12/5).
- **Breaks / Caveats:** Hitting O~(N^2.5) on full rational height exceeds N^2 = n^8 on Zhang's N = q^2 system.

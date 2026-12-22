---
id: legall2018improved
title: "Le Gall & Urrutia (2018) — Improved rectangular matrix multiplication"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [legall2012rectangular, vassilevskawilliams2012multiplying]
submissions: []
relations:
  - { rel: extends, target: papers/legall2012rectangular.md }
  - { rel: motivates, target: papers/alman2025asymmetry.md }
  - { rel: motivates, target: leads/rectangular-convexity-1445-over-138.md }
---

# Le Gall & Urrutia (2018) — Improved rectangular matrix multiplication

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Francois Le Gall, Florent Urrutia
- **Venue:** *Proceedings of SODA 2018, SIAM, 1029-1046 (arXiv:1708.05622)* (2018)
- **Identifiers:** DOI `10.1137/1.9781611975031.67` · arXiv `1708.05622`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1 & Table 1 (arXiv:1708.05622):** Raises the dual rectangular matrix multiplication exponent to alpha > 0.31389 (in particular alpha >= 31/100) and tightens omega(1, 1, k) across all k in (0, 1] using fourth powers of the Coppersmith-Winograd tensor.

## What Transfers vs. What Breaks Here

- **Transfers:** Yields sharper rectangular exponents for deterministic (31/3, 25/3) / (2561/250, 42/5) and widens the Obstruction-3 zero-overhead region m <= 2 alpha / (2 - alpha) from 6/17 (~0.3529) up to ~0.3723.
- **Breaks / Caveats:** Cannot by itself bypass Strassen's generic 3-block barrier or Obstruction 1's single-row clearing factor.

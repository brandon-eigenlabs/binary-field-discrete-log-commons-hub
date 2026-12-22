---
id: eberly2007faster
title: "Eberly et al. (2007) — Faster black-box inversion via block projections"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [eberly2006sparse, villard1997further]
submissions: []
relations:
  - { rel: extends, target: papers/eberly2006sparse.md }
  - { rel: motivates, target: papers/peng2021solving.md }
  - { rel: motivates, target: papers/casacuberta2022faster.md }
---

# Eberly et al. (2007) — Faster black-box inversion via block projections

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Wayne Eberly, Mark Giesbrecht, Pascal Giorgi, Arne Storjohann, Gilles Villard
- **Venue:** *Proceedings of ISSAC 2007, ACM, 143-150 (arXiv:cs/0701188)* (2007)
- **Identifiers:** DOI `10.1145/1277548.1277569` · arXiv `cs/0701188`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 2-4 (pp. 144-149):** Inverts an N x N sparse black-box matrix over a finite field faster than dense matrix multiplication O(N^omega) by decomposing A^(-1) into block-Krylov matrices and low-displacement-rank block-Hankel inverses.

## What Transfers vs. What Breaks Here

- **Transfers:** Relevant to deterministic medium-space kernel computation (if derandomized via Forbes-Shpilka Wronskian condensers) and to black-box solvers once N << n^4.
- **Breaks / Caveats:** Outputting an explicit N x N inverse automatically costs >= N^2 = n^8 space and time on N = q^2.

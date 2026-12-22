---
id: casacuberta2022faster
title: "Casacuberta & Kyng (2022) — Faster sparse matrix inversion and rank in finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [eberly2007faster, peng2021solving, legall2018improved]
submissions: []
relations:
  - { rel: extends, target: papers/eberly2007faster.md }
  - { rel: extends, target: papers/peng2021solving.md }
  - { rel: bounds, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Casacuberta & Kyng (2022) — Faster sparse matrix inversion and rank in finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Silvia Casacuberta, Rasmus Kyng
- **Venue:** *13th Innovations in Theoretical Computer Science Conference (ITCS 2022), arXiv:2106.09830* (2022)
- **Identifiers:** arXiv `2106.09830`
- **Domain:** `linear-algebra` · **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Theorem 1.1 & Sections 3-5 (arXiv:2106.09830):** Computes explicit inverse, rank, and nullspace of an O~(N)-sparse N x N matrix over a finite field in O(N^2.2131) expected field operations by pairing EGGSV block-Krylov decomposition with fast rectangular FMM low-displacement-rank block-Hankel inversion.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly applicable to deterministic-track medium/high-space kernel solves (if derandomized) and yields sub-(6.589, 6) Las Vegas exponents immediately if Direction 3 shrinks N below n^(6589/2213.1) ~ n^2.977.
- **Breaks / Caveats:** Cannot beat (8, 4) or enter Gap A/B on Zhang's fixed N = q^2 = n^4 dimension because every black-box sparse solver requires Omega(N^2) = Omega(n^8) bit operations.

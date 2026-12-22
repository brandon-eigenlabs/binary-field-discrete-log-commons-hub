---
id: strassen1988asymptotic
title: "Strassen (1988) — The asymptotic spectrum of tensors"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [bini1980relations, alder1981algorithmic]
submissions: []
relations:
  - { rel: extends, target: papers/bini1980relations.md }
  - { rel: bounds, target: negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md }
---

# Strassen (1988) — The asymptotic spectrum of tensors

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Volker Strassen
- **Venue:** *Journal fur die reine und angewandte Mathematik (Crelle) 384, 102-152* (1988)
- **Identifiers:** DOI `10.1515/crll.1988.384.102`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 3-5 (pp. 122-148):** Introduces the asymptotic spectrum of tensors and establishes the generic asymptotic rank bound R~(T) <= N^((2/3) omega) for generic N x N x N tensors via 3-way matrix-multiplication reduction.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly governs our new 3-block coded-sum contraction achieving tau = (4/3) omega <= 19/6 (improving midpoint-split VW12 by 5/24) and proves that breaking tau < 2.589 for Gap B requires exploiting non-generic algebraic structure.
- **Breaks / Caveats:** Rules out entering Gap A or Gap B via generic k-block FMM over lem:coded alone (0 non-dominated hits across the entire 5D batched 3-block grid even with precomputed P + LG12 + VW12).

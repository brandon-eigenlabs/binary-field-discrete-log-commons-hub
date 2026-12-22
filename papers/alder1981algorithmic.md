---
id: alder1981algorithmic
title: "Alder & Strassen (1981) — Algorithmic complexity of associative algebras"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: []
relations:
  - { rel: motivates, target: papers/strassen1988asymptotic.md }
  - { rel: motivates, target: leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md }
  - { rel: bounds, target: negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md }
---

# Alder & Strassen (1981) — Algorithmic complexity of associative algebras

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Antonio Alder, Volker Strassen
- **Venue:** *Theoretical Computer Science 15(2), 201-211* (1981)
- **Identifiers:** DOI `10.1016/0304-3975(81)90117-7`
- **Domain:** `linear-algebra` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Theorem 1 (pp. 202-206):** Proves that the bilinear rank R(A) of multiplication in any finite-dimensional associative algebra A over a field satisfies R(A) >= 2 dim(A) - t, where t is the number of maximal two-sided ideals of A.

## What Transfers vs. What Breaks Here

- **Transfers:** Proves that although every slice of K_72 has full rank 72, its abstract bilinear rank is linear O(dim S) = O(q^2) — clarifying that the true barrier in Obstruction 1 is explicit O(q^2)-time coordinate representation and denominator clearing, not abstract tensor rank.
- **Breaks / Caveats:** Minimal-rank multiplication in Q x K_72 via polynomial arithmetic mod mu(X) requires computing/storing mu(X) (hitting the q^4 Krylov and q^4-bit storage walls).

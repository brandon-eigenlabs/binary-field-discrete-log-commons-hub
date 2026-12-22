---
id: barbulescu2014heuristic
title: "Barbulescu, Gaudry, Joux & Thome (2014) — Heuristic quasi-polynomial DLP in small characteristic"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [joux2014index]
submissions: []
relations:
  - { rel: extends, target: papers/joux2014index.md }
  - { rel: motivates, target: papers/kleinjung2021quasipoly.md }
---

# Barbulescu, Gaudry, Joux & Thome (2014) — Heuristic quasi-polynomial DLP in small characteristic

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Razvan Barbulescu, Pierrick Gaudry, Antoine Joux, Emmanuel Thome
- **Venue:** *Advances in Cryptology - EUROCRYPT 2014, LNCS 8441, Springer, 1-16* (2014)
- **Identifiers:** DOI `10.1007/978-3-642-55220-5_1`
- **Domain:** `discrete-log` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 3-5 (pp. 5-14):** Achieves heuristic quasi-polynomial runtime n^(O(log n)) for discrete logarithms in F_{q^k} of small characteristic by combining Frobenius representation with recursive PGL_2(F_q) degree-2 descent.

## What Transfers vs. What Breaks Here

- **Transfers:** Establishes the PGL_2(F_q) degree-2 descent paradigm and illustrates how transitive projective actions generate structured factor-base relations with small base field q = O(n).
- **Breaks / Caveats:** Recursive degree-2 descent has depth O(log n) with branching factor O(q), yielding quasi-polynomial n^(O(log n)) rather than polynomial time without Zhang's direct linear-system elimination.

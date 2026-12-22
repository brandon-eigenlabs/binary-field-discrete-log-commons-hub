---
id: couveignes2009elliptic
title: "Couveignes & Lercier (2009) — Elliptic periods for finite fields"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [waterhouse1969abelian]
submissions: []
relations:
  - { rel: extends, target: papers/waterhouse1969abelian.md }
  - { rel: motivates, target: papers/kleinjung2021quasipoly.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Couveignes & Lercier (2009) — Elliptic periods for finite fields

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Jean-Marc Couveignes, Reynald Lercier
- **Venue:** *Finite Fields and Their Applications 15(1), 1-22* (2009)
- **Identifiers:** DOI `10.1016/j.ffa.2008.07.004`
- **Domain:** `elliptic-curves` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 2-4 (pp. 3-14):** Constructs explicit normal bases and cyclic degree-d extensions of F_q using torsion translations on an elliptic curve E/F_q with d | |E(F_q)|, laying the algebraic foundation for elliptic-curve presentations of finite fields.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly supplies the cyclic-translation presentation of F_{q^d} via a point of order d in E(F_q) used in both Kleinjung-Wesolowski and Zhang's Section 2-3 setup, and suggests generalizing elliptic periods to genus-2 Jacobians J_C(F_q) where |J_C(F_q)| ~ q^2 supports d = 2n already at q = n^(1+o(1)).
- **Breaks / Caveats:** In genus 1, the Hasse interval [q + 1 - 2 sqrt(q), q + 1 + 2 sqrt(q)] has width 4 sqrt(q), making q = Omega(n^2) unavoidable for guaranteed divisibility by 4d.

---
id: koblitz1989hyperelliptic
title: "Koblitz (1989) — Hyperelliptic cryptosystems"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [cantor1987jacobian]
submissions: []
relations:
  - { rel: extends, target: papers/cantor1987jacobian.md }
  - { rel: motivates, target: papers/gaudry2000hyperelliptic.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Koblitz (1989) — Hyperelliptic cryptosystems

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Literature Map](../overview/03-literature-map-and-transfer-matrix.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Neal Koblitz
- **Venue:** *Journal of Cryptology 1(3), 139-150* (1989)
- **Identifiers:** DOI `10.1007/BF02252872`
- **Domain:** `elliptic-curves` · **Transfer Status:** `foundational`

## Key Locators & Claims

- **Sections 3-5 (pp. 142-149):** Extends Cantor's Jacobian composition/reduction algorithm to general hyperelliptic equations y^2 + h(x)y = f(x) over binary fields F_{2^k}.

## What Transfers vs. What Breaks Here

- **Transfers:** Enables exact zero-float binary genus-2 Jacobian verification and torsion subgroup generation in F_{2^k}.
- **Breaks / Caveats:** No built-in linear relation system for finite-field discrete logarithms.

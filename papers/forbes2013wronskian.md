---
id: forbes2013wronskian
title: "Forbes & Shpilka (2013) — Explicit Noether normalization and folded Wronskian rank condensers"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: []
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: concepts/two-extraction-folded-wronskian-projector.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/sub-n8-space-krylov-condenser.md }
---

# Forbes & Shpilka (2013) — Explicit Noether normalization for simultaneous conjugation via polynomial identity testing

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Michael A. Forbes, Amir Shpilka
- **Venue:** *Approximation, Randomization, and Combinatorial Optimization. Algorithms and Techniques (APPROX-RANDOM 2013)*, LNCS 8096, pp. 527–542
- **Identifiers:** DOI `10.1007/978-3-642-40328-6_37` · arXiv `1303.0084`
- **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Sections 3–4 (and companion folded Wronskian constructions in Forbes–Shpilka arXiv:`1111.0663` and Forbes–Guruswami arXiv:`1411.7455`, Construction 2.7 & §6):** Establishes explicit deterministic hitting sets and **folded Wronskian rank condensers** evaluating polynomials at geometric progressions $(\omega^i x)^j$ for a high-order multiplicative element $\omega$, preserving linear independence of any low-rank subspace deterministically over sufficiently large fields.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly inspires the deterministic two-sided folded Wronskian windows $V_\ell$ in Zhang Section 20 (`condense.tex`, Lemma 20.2) and our Stage-1 two-extraction projector ([two-extraction-folded-wronskian-projector.md](../concepts/two-extraction-folded-wronskian-projector.md)). Because every prime $\ell \mid D$ exceeds $12c$ after smooth trial division, an element $\omega \in (\mathbb{Z}/D\mathbb{Z})^\times$ of order $\ge 12c$ modulo every prime factor is found deterministically without factoring $D$.
- **Breaks / Caveats:** Standard folded Wronskian lemmas assume a field; lifting to composite non-reduced residue rings $\mathbb{Z}/D\mathbb{Z}$ (including prime powers $\ell^e \mid D$) requires combining unit-pivot extraction, the modulus-split rule, and the nilpotent-safe stopping identity $T(K G W_0) = 0$ proved in Section 7 of our `(127/12, 25/3)` lead.

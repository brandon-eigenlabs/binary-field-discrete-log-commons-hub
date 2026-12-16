---
id: jeannerod2018approximant
title: "Jeannerod, Neiger & Villard (2020) — Fast computation of approximant bases in canonical form"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [vassilevskawilliams2012multiplying]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: concepts/block-toeplitz-approximant-generalized-inverse.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Jeannerod, Neiger & Villard (2020) — Fast computation of approximant bases in canonical form

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Authors:** Claude-Pierre Jeannerod, Vincent Neiger, Gilles Villard
- **Venue:** *Journal of Symbolic Computation* 98, pp. 192–224 (2020); preprint arXiv:`1801.04553` (Jan 2018, rev. 2019)
- **Identifiers:** DOI `10.1016/j.jsc.2019.07.011` · arXiv `1801.04553`
- **Transfer Status:** `positive-lead`

## Key Locators & Claims

- **Section 3 (PM-Basis & M-Basis):** Computes a shifted Popov / canonical minimal approximant basis for an $m \times n$ polynomial matrix of precision order $\sigma$ in $\widetilde{O}(m^{\omega - 1} n \sigma)$ field operations via divide-and-conquer recursion without assuming generic rank profile.

## What Transfers vs. What Breaks Here

- **Transfers:** Directly powers the shifted approximant solve $[F(T), -I_{b_0}] v \equiv 0 \pmod{T^{2t_0 - 1}}$ in Zhang Section 17 (`blocks.tex`) and Stage 1 of [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md), yielding a compact generalized inverse $G$ satisfying $W_0 G W_0 = W_0$ in $\widetilde{O}(b_0^{\xi_0} t_0 \lambda)$ bit steps and $\widetilde{O}(c b_0 \lambda)$ working bits even when $W_0$ is rank-deficient modulo $D$.
- **Breaks / Caveats:** Over composite rings $\mathbb{Z}/D\mathbb{Z}$, pivot selection in base-case `M-Basis` must check $\gcd(D, z)$: units invert immediately, while $1 < \gcd(D, z) < D$ triggers the modulus-split rule into coprime children (`eq:split`).

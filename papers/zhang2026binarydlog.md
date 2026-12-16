---
id: zhang2026binarydlog
title: "Zhang (2026) — A deterministic polynomial-time algorithm for discrete logarithms in binary fields (v1.3)"
role: paper-note
status: verified
licence: CC-BY-4.0
cites: [kleinjung2021quasipoly, waterhouse1969abelian, voloch1988cyclic, pohlig1978improved, harvey2021integer, jeannerod2018approximant, forbes2013wronskian, amanov2026polynomials]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: bounds, target: overview/00-contract-and-thresholds.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
  - { rel: motivates, target: leads/unbalanced-mixed-plane-cut-below-66-over-5.md }
---

# Zhang (2026) — A deterministic polynomial-time algorithm for discrete logarithms in binary fields (Preprint v1.3)

> **Navigation:** [Home](../README.md) · [Bibliography](../data/bibliography.json) · [Contract & Thresholds](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

- **Author:** Kaiyi Zhang (Tsinghua University)
- **Version / Date:** Preprint v1.3, 16 December 2026 (117 pages)
- **Pinned Source Commit:** [`50ed6776ed8af0c3823a7fe0f94edb66f8f244a2`](https://github.com/kzoacn/math/blob/50ed6776ed8af0c3823a7fe0f94edb66f8f244a2/preprints/A-deterministic-polynomial-time-algorithm-for-discrete-logarithms-in-binary-fields-December-14-2026/paper.pdf) (`kzoacn/math`, tag `binary-dlog-v1.3`, CC-BY-4.0 preprint / MIT Lean & Python code)
- **Transfer Status:** `deployed` (defines the four granted reference routines `D`, `S`, `R14`, `K` in `rules.md`)

## Key Locators & Claims

| Section / File | Theorem / Lemma | Claim & Bit Complexity |
|---|---|---|
| §1 (`main.tex`), §§2–7 (`interpolation.tex`–`cost.tex`) | Theorem 1.1, Theorem 2.1, Prop. 5.1 | Dense routine **`D`**: $\widetilde{O}(n^{14})$ bit time, $\widetilde{O}(n^9)$ working bits via two-round trace interpolation, quartic plane sections, and $\bmod L^2$ secant comparison. |
| §8 (`fast.tex`) | Theorem 8.1, Lemma 8.2 | Odd-determinant transfer $C_0 = (q^3 + 1)I - qA \equiv I \pmod 2$, $\log_2 |\det C_0| = \widetilde{O}(n^4)$, Walsh–Hadamard all-circles action ($\widetilde{O}(n^6 \lambda)$), prime-power digit recovery. |
| §10 (`space.tex`) | Theorem 10.1 | Streaming routine **`S`**: $\widetilde{O}(n^{14})$ bit time, $\widetilde{O}(n^4)$ working bits via 2-adic bitstream elimination and single-row determinant replacement. |
| §14 (`mixed.tex`) | Lemma 14.1, Corollary 14.2 | Selected-row routine **`R14`**: $n^{66/5 + o(1)}$ bit time and $\widetilde{O}(n^4)$ working bits (or $n^{40/3 + o(1)}$ without FMM). Single-transfer/single-grid action in $\widetilde{O}(Q)$ bit time without FMM. |
| §§15–21 (`adaptive.tex`–`projector.tex`) | Theorem 15.1, Theorem 20.1, Corollary 21.1 | Adaptive kernel routine **`K`**: $n^{9.6618 + o(1)}$ bit time and $\widetilde{O}(n^{8.486})$ working bits via block-Toeplitz shifted approximant generalized inverses and two-extraction folded Wronskian projectors. |
| §22 (`stationary.tex`) | Propositions 22.1–22.2 | Singular-grid counterexample showing why arbitrary preimage selection on a single grid fails when true entries vanish modulo a prime. |
| §27 (`cm.tex`) | Proposition 27.1 | Elementary self-contained CM lattice construction of an ordinary cyclic elliptic curve over $\mathbb{F}_q$ of prescribed order $m = 4d(\lfloor q/(4d) \rfloor + 1)$. |
| §29 (`checks.tex`) | Verification scope | Lean 4.33.1 checks single-tape polynomial existence (and a doubly-exponential explicit degree $k = 2^{2^{1139}}$); multitape exponents are mathematical derivations awaiting peer review. |

## What Transfers vs. What Breaks Here

- **Transfers:** All four routines `D, S, R14, K` are explicitly granted as problem premises in `rules.md`. Furthermore, Sections 2–5, 8.1, 8.3, 8.6, 14.1–14.2, 17, 20–21, and 27 can be reassembled self-contained **without** `AVZ` ([amanov2026polynomials](amanov2026polynomials.md)) to open new Pareto points such as `(127/12, 25/3)` ([continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md)).
- **Breaks / Caveats:** The preprint explicitly discloses heavy AI assistance and notes that it awaits external human peer review. Its multitape exponents in Sections 14–21 depend on the Oct-2026 preprint `arXiv:2610.30054` (`AVZ`); outside black-box calls to `R14` and `K`, any submission modifying those sections cannot cite `AVZ` without proving it in full under `binary-dlog-validity-v1`.

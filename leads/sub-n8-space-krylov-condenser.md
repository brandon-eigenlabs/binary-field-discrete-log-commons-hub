---
id: sub-n8-space-krylov-condenser
title: "Lead: Breaking the S = 8 Working-Space Barrier via Matrix-Free Krylov Condensers"
role: lead
status: active-lead
licence: CC-BY-4.0
cites: [zhang2026binarydlog, forbes2013wronskian, jeannerod2018approximant]
submissions: [322d7551-ad5e-4354-83f0-13b3ac3c06ea, 6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: extends, target: concepts/two-extraction-folded-wronskian-projector.md }
  - { rel: extends, target: negatives/snf-single-invariant-factor-blocks-batch-2adic.md }
  - { rel: bounds, target: overview/01-frontier-chronicle.md }
---

# Lead: Breaking the $S = 8$ Working-Space Barrier via Matrix-Free Krylov Condensers

> **Navigation:** [Home](../README.md) · [Leads Data](../data/leads.json) · [SNF Negative Result](../negatives/snf-single-invariant-factor-blocks-batch-2adic.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Structural Barrier

Between the low-space anchor `R14 = (13.2, 4)` and our $\tau = 1/3$ Wronskian lead `(127/12, 25/3) ≈ (10.583, 8.333)`, the entire working-space interval **$S \in (4, 8)$** remains completely empty. Why do all projector-based Stage-1/Stage-2 algorithms pile up at $S \ge 8$?

1. **Explicit kernel basis storage:** At worst-case starting bit length $\lambda_D = \Theta(n)$, the odd-determinant transfer $C_0$ ($c = \Theta(n^4)$) has kernel width $k_D$ bounded only by $\lambda_D k_D = \widetilde{O}(c) = \widetilde{O}(n^4)$. Storing even **one** explicit $c \times k_D$ basis of $\ker C_0$ over $\mathbb{Z}/D\mathbb{Z}$ takes $O(c k_D \lambda_D) = \widetilde{O}(c^2) = \widetilde{O}(n^8)$ working bits.
2. **Short Schur-complement inverse $U_1^{-1}$:** In the two-extraction folded Wronskian projector ([two-extraction-folded-wronskian-projector.md](../concepts/two-extraction-folded-wronskian-projector.md)), storing the $h \times h$ inverse $U_1^{-1} = (E_1 S F_1)^{-1}$ over $\mathbb{Z}/D\mathbb{Z}$ uses $O(h^2 \lambda)$ bits, where $h = \widetilde{O}(c t_0 / \lambda)$ reaches $h^2 \lambda = \widetilde{O}(c^2 t_0^2 / \lambda) \ge \widetilde{O}(n^8)$ whenever $t_0^2 \ge \lambda$.
3. **Why naive 2-adic batching fails from below ($S = 4 \to S \in (4, 8)$):** Attempting to speed up `space.tex` from $S = 4$ by replacing $p$ rows at once in one 2-adic stream is refuted by the Smith normal form counterexample $P = \operatorname{diag}(1, \ell^p)$ ([snf-single-invariant-factor-blocks-batch-2adic.md](../negatives/snf-single-invariant-factor-blocks-batch-2adic.md)).

## Hypothesis & Candidate Mechanisms

Investigate whether a **matrix-free 1-parameter Krylov / block-Wiedemann condenser** can eliminate explicit storage of both $U_1^{-1}$ and the full $c \times k_D$ basis $Z$:

- **Direction A (Matrix-free implicit $U_1^{-1} v$ via Krylov):** Instead of inverting $U_1 = E_1 S F_1$ explicitly in $O(h^2 \lambda)$ bits, test whether a structured 1-parameter folded Wronskian family preserves low displacement rank in $U_1$ so $U_1^{-1} v$ can be applied via an approximant basis in $O(h \cdot r_{\text{disp}} \cdot \lambda) \ll O(n^8)$ bits.
- **Direction B (Streaming kernel columns directly into Stage 2):** Because Stage 2 only needs inner products $H z$ (via Walsh–Hadamard in $\widetilde{O}(n^6 \lambda)$ time and $\widetilde{O}(n^6 + n^4 \lambda)$ space), generating columns of $R F_2$ in narrow strips of width $w \ll k_D$ rather than storing all $k_D$ columns simultaneously could cap Stage-2 live state at $\widetilde{O}(c w \lambda + n^6)$, potentially entering $S \in [6, 7.5]$ with $T \in (11, 13)$.

## Test Protocol & Stop Criteria

- **Test protocol:** Derive exact displacement-rank and working-bit budgets for both Directions A and B across the full modulus-split spectrum $\lambda \in [1, n]$ (watching specifically for the small-$\lambda$, large-$h$ regime where $h \approx c = \Theta(n^4)$!).
- **Stop criteria:** Promote to a self-contained proof lead if a schedule simultaneously achieves $s < 8$ and $t < 13.2$ with classical arithmetic; otherwise record any proved rank/space obstruction as a quantified negative result in `negatives/`.

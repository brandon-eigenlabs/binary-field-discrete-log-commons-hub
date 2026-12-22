---
id: multi-row-unimodularity-vs-coordinate-wall
title: "Negative Result: Multi-Row Unimodularity (c_B = 1) vs. Coordinate-Realization Density Wall (Direction 1)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, alder1981algorithmic, bini1980relations, vassilevskawilliams2012multiplying, alman2025asymmetry, villard1997further, kedlaya2011fast, chudnovsky1988algebraic, shparlinski1992curves, bostan2003tellegen, burgisser1997algebraic]
submissions: []
relations:
  - { rel: refutes, target: leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md }
  - { rel: extends, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: bounds, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
  - { rel: motivates, target: leads/implicit-returning-algebra-and-batched-folds.md }
---

# Negative Result: Multi-Row Unimodularity ($c_B = 1$) vs. Coordinate-Realization Density Wall (Direction 1)

> **Navigation:** [Home](../README.md) · [Maximal-Order Trace Barrier](maximal-order-trace-and-blackbox-sparse-barriers.md) · [Refuted Lead: Multi-Row Coprime Ideals](../leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md) · [New Lead: Implicit Returning Algebra](../leads/implicit-returning-algebra-and-batched-folds.md)

## Verdict & Verification Summary

- **Verdict:** **DEFINITIVE `NO-GO`** for unlocking Streamed-$B$ / Stored-$R$ Gap A `(31/4, 62/13)` via multi-row coprime-ideal coordinate embeddings $\Phi_{r_1, \dots, r_k} : \mathcal{O}_{\mathrm{End}} \hookrightarrow (\Lambda^*)^k$.
- **Exact Verification:** **`19,541 / 19,541` exact assertions PASS** (`test_dir1_multirow.py`, `244s`, AST-audited: `0` float literals, `0` `float()` calls, `0` `ast.Div` operators).

## Obstruction Theorem (Multi-Row Unimodularity vs. Coordinate-Realization Wall)

For the $V_2$-invariant returning-operator endomorphism ring $\mathcal{O}_{\mathrm{End}} = \mathbb{Q}[A_{\mathrm{tr}}|_{U_{++}}] \cap \mathrm{Mat}_{d \times d}(\mathbb{Z})$ on $E_1 / \mathbb{F}_q$ ($d = q(q+2)/4 + 1$):

### 1. Surprising Positive Algebraic Result (Exp 1A — Exact Unimodular $c_B = 1$ Across ALL Primes $p \ge 2$)
Combining the special orbit $e_{x^*}^\top$ with ONE generic size-4 orbit $e_{r_1}^\top$ completely annihilates $c_B$ — yielding a **unimodular split injection** $\Phi_{x^*, r_1}^{\mathcal{O}} : \mathcal{O}_{\mathrm{End}} \hookrightarrow \Lambda^* \oplus \Lambda^*$ ($D_d = 1$, $c_B = 1$, zero extra torsion primes across ALL $p \in [2, \infty)$) and exact 2-generation $\Lambda^* = e_{x^*}^\top \mathcal{O}_{\mathrm{End}} + e_{r_1}^\top \mathcal{O}_{\mathrm{End}}$:

| Curve | $d$ | $[\mathcal{O}_{\mathrm{End}} : \mathbb{Z}[A]]$ | Primes Scanned | Extra Drops (`2-gen`/`3-row`) | $[\Lambda^* : \Phi_{x^*}(\mathcal{O}_{\mathrm{End}})]$ | $[\Lambda^* : \Phi_{0\infty}(\mathcal{O}_{\mathrm{End}})]$ | $\gcd(\mathrm{ind}_{x^*}, \mathrm{ind}_{r_1})$ | Exact $D_d^{\mathcal{O}}$ |
|---|---:|---:|---:|---:|---|---|---:|---:|
| `GF(8) \|G\|=8` | 21 | 67 digits | exact HNF (all $p$) | `0 / 0` | $2^{46}\cdot 5\cdot 13$ (16 digits) | $2^{46}\cdot 5\cdot 13$ | `1` | **`1`** |
| `GF(16) \|G\|=12` | 73 | 1,254 digits (`g_com`) | all `669` ($p < 5000$) + 60-bit CRT | `0 / 0` | $2^{216}\cdot 7\cdot 11\cdot 184409\cdot 655273$ (78 digits) | $2^{216}\cdot 3^2\cdot 7\cdot 11^2\cdot 2939\cdot 184409$ | `11` ($\operatorname{rk}_{11}=73$) | **`1`** |
| `GF(16) \|G\|=20` | 73 | 1,239 digits (`g_com`) | all `303` ($p < 2000$) + 60-bit CRT | `0 / 0` | $2^{216}\cdot 5^4\cdot 309857\cdot 18934969$ (81 digits) | $2^{216}\cdot 3\cdot 5^3\cdot 2791\cdot 5443\cdot 309857$ | `1` | **`1`** |

*(All $\mathbb{F}_{16}$ determinants reconstructed via 210 60-bit CRT primes exceeding twice the Hadamard bound and verified modulo an unused 60-bit prime; both special-orbit quotients factor completely to cofactor `1`.)*

### 2. Four Independent Algorithmic Complexity Walls (Exp 1B — Blocking $(q^{27/8}, q^2)$)
Driving $c_B = 1$ algebraically **does not** yield a sub-$q^{27/8}$-time, $O(q^2)$-space cleared multiplication algorithm:
1. **Dense Unstructured $\Psi$ & Bézout Operators ($\Omega(q^4)$ space/apply, $\Omega(q^6)$ tensor):** Even after exact integral LLL (Cohen Alg. 2.6.7) + Babai reduction on `GF(8) |G|=8` ($d=21$), the unimodular left inverse $\Psi \in \mathbb{Z}^{21 \times 42}$ is **79% dense** (`703/882`, every row $\ge 29/42$), the exact Bézout operators $(U_{j,1}, U_{j,2})$ for the 19 non-basis rows are **93–94% dense** (`avg 413, 415 / 441`), the LLL multiplication tensor of $\mathcal{O}_{\mathrm{End}}$ is **80% dense** (**88%** non-$I$), and the 41 distinct columns of $M_{2\text{-row}}^{\mathcal{O}}$ have `spark >= 4` with **0/19** non-self-adjoint row-2 entries in any $\le 2$-term $\mathbb{Q}$-span. Precomputing $\Psi$ via HNF/SNF costs $\Omega(d^\omega) \ge \Omega(q^{19/4})$.
2. **Polynomial-Ring $\mathbb{Z}[t]/(m_A(t))$ Wall:** Exact CRT reconstruction of $m_A(t) \in \mathbb{Z}[t]$ proves coefficient bit-length grows as $\Theta(d \log q)$ (`460 -> 6,529` total bits $\implies \Theta(q^4 \log q)$ storage) with exponential index $[\mathcal{O}_{\mathrm{End}} : \mathbb{Z}[A]]$ (`67 -> 1,254` digits) and severe mod-2 rank collapse (`rk_2 = 30/73` on `|G|=12`, `6/73` on `|G|=20`).
3. **CRT / Small-Prime Krylov / Kedlaya–Umans Conversion Wall ($\Omega(q^5)$ per prime):** Computing $m_A(t) \bmod p$ via Wiedemann or converting $e_r^\top X \bmod p \mapsto f_X(t) \bmod p$ costs $\Omega(d \cdot \mathrm{nnz}(A)) = \Omega(q^5) \gg q^{27/8}$.
4. **No Geometric `lem:coded` Closed Form:** $\{I, A_P\}$ spans rank `3/73` and $\{R_{r_1, r_2}\}$ spans `16/73`; the Bézout operators encode arithmetic inverses modulo 78- and 50-digit norms in $K_{72}$, not low-degree $\mathbb{F}_q$ incidence kernels.

### 3. Single-Functional Escape Refutation & Norm Jump Theorem (Exp 1C, `GF(16) |G|=12`)
Scanning `81` structured functionals on $U_{++}$ (`66` full-rank + `12` zero-sum differences on quotient $K_{72}$ + `3` degenerate) and `13` on direct $Y_{++}$ (`7` full-rank + `6` degenerate) yields **`0` smooth functionals** (smallest reconstructed denominator $> 1.67 \times 10^{11}$). Leaving the special-orbit locus destroys the $2^{216}$ symmetry factor (`v_2: 216 -> 1`) and jumps the odd norm from **13 digits** (`x*`) to **31 digits** (`x* + 0i`), **65 digits** ($\mathbf{1}_{\mathbb{P}^1(k)}$), **75 digits** ($\mathbf{1}_{\mathrm{norm}}$), **85 digits** (`x* + r_1`), and **132 digits** ($\mathbf{1}_{\mathrm{bnd}}$).

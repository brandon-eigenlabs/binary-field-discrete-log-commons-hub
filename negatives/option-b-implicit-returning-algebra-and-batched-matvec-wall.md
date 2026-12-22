---
id: option-b-implicit-returning-algebra-and-batched-matvec-wall
title: "Negative Result: Implicit Returning-Algebra, Odd-Part P Refutation, & Batched Signed-Fold Matvec Wall (Option B)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, bostan2008displacement, kailath1979displacement, bostan2003tellegen, coppersmith1994solving, kaltofen2005determinants, legall2012rectangular, alman2025asymmetry, dixon1982exact, alder1981algorithmic]
submissions: []
relations:
  - { rel: refutes, target: leads/implicit-returning-algebra-and-batched-folds.md }
  - { rel: extends, target: negatives/multi-row-unimodularity-vs-coordinate-wall.md }
  - { rel: extends, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: bounds, target: concepts/holindauer-whitebox-lineage-and-chart01-audit.md }
---

# Negative Result: Implicit Returning-Algebra, Odd-Part $P$ Refutation, & Batched Signed-Fold Matvec Wall (Option B)

> **Navigation:** [Home](../README.md) · [All Negative Results](README.md) · [Direction 1 Coordinate Wall](multi-row-unimodularity-vs-coordinate-wall.md) · [Holindauer Lineage Audit](../concepts/holindauer-whitebox-lineage-and-chart01-audit.md) · [Refuted Option B Lead](../leads/implicit-returning-algebra-and-batched-folds.md)

## Verdict & Verification Summary

- **Verdict:** **DEFINITIVE `NO-GO`** (`11,740 / 11,740` exact AST 0-float assertions PASS, zero float literals, zero `float()` calls, zero `ast.Div` true-division nodes).
- **Claim ruled out:** Bypassing the dense 2-row left inverse $\Psi$ inside Zhang's $E_1 / \mathbb{F}_q$ four-chart incidence algebra via (1) `Holindauer`'s odd-part $P$ / Chart `01` ambient projections, (2) low displacement/Kronecker rank or batched signed-fold matvecs $M_i \cdot V$ for Block Wiedemann mod $2$, or (3) implicit mod-$2^J$ polynomial / short-word / Euler-product representations of $B = d^{-1} \bmod 2^J$ **cannot** beat `(8, 4)` unconditionally.

---

## 1. Exp B1 — Odd-Part Reduction Theorem (Refuting `Holindauer`'s Odd-Part $P$ & Chart `01` Claim)

| Object / Audit | `E_1/GF(8) \|G\|=8` (`dU=21, dY=25, dV=21`) | `E_1/GF(16) \|G\|=12` (`dU=73, dY=81, dV=73`) | `E_1/GF(16) \|G\|=20` (`dV=73`) |
|---|---|---|---|
| Chart `10` $\dim_{\mathbb{Q}}(M_0 \mathcal{S}_U)$ vs. $+ \operatorname{span}\{M_r\}$ | `21` vs. `21` ($P_{10} = M_0\mathcal{S}_U$) | `73` vs. `73` ($P_{10} = M_0\mathcal{S}_U$) | — |
| $P_{10}$ evaluated at ALL $Y_{++}$ rows (smooth $\le 15000$) | **`0 / 25`** (min `37,421 = 23 * 1627`) | **`0 / 81`** (min `51,273,678,947`) | — |
| $P_{10}^\top = \mathcal{S}_U M_0^\top$ drops mod `{655273, 2939, 184409}` | — | **`6, 6, 4`** (identical to $\mathcal{S}_U$); **`0 / 73`** smooth | — |
| Bridge $b_0 = N_0 W_{10} M_0|_{U_{++}\to V_{++}}$ rank & smooth rows | `21/21`; **`0 / 21`** (`min_den = 2,874,494,115`) | `73/73`; **`0 / 73`** (`min_den = 341,485,009,870`) | — |
| Chart `01` $\dim_{\mathbb{Q}}(S_{V01}N_0)$ vs. multi-shift $+ \operatorname{span}\{N_r\}$ | `21` vs. **`22 > 21`** | `73` vs. **`77 > 73`** (cannot inject into $V_{++}^*$) | — |
| Chart `01` $P_{01} = S_{V01} N_0$ ALL $V_{++}$ rows (smooth $\le 50000$) | `1 / 21` (min `10,262`) | **`0 / 73`** (`min_den = 157,868,697,478`) | — |
| Chart `01` $S_{V01}$ row `0` (`pt = None`, size-1 orbit) `lcm(Tr(E_j))` | `12 = 2^2 * 3` | **`2^5 * 3 * 461 * 631`** (`27,925,536`) | **`44/73` entries `> 10^{12}`**, primes `10831, 14449` |

**Algebraic Mechanism:**
1. On Chart `10`, $M_r \in M_0 \mathcal{S}_U$ for every $r \in T_0/\pm$, so $P_{10} = M_0 \mathcal{S}_U$ is a **rank-1 free $\mathcal{S}_U$-module**. Every left functional factors identically as $\ell^\top(M_0 R) = (M_0^\top \ell)^\top R = \Phi_{M_0^\top \ell}(R)$, inheriting the Maximal-Order Trace Theorem obstruction verbatim (and on $P_{10}^\top = \mathcal{S}_U M_0^\top$, injectivity of $M_0^\top$ preserves every rank drop mod `{655273, 2939, 184409}`).
2. On Chart `01` (`N_coset`), $S_{V01} \cong \mathbb{Q} \times K'_{72}$ (proved irreducible deg-72 via DDF mod `101` and `107`, non-isomorphic to Chart `10`'s $K_{72}$ and failing to intertwine $S_{Y10}$). Its multi-shift odd module has dimension `77 > 73 = dim V_{++}^*` (cannot inject into the point dual), `0/73` rows of $P_{01}$ are smooth on `GF(16)`, and even $S_{V01}$'s unique size-1 branch orbit (`pt = None`) blows up with uncontrolled primes `461, 631` (`|G|=12`) and `10831, 14449` + `44/73` entries $> 10^{12}$ (`|G|=20`).

---

## 2. Exp B2 — Full $\Theta(q^2)$ Displacement / Kronecker / Tucker Ranks & Block-Wiedemann $\beta$-Cancellation

- **Displacement Rank (`kailath1979displacement`, `bostan2008displacement`):** Across all 5 operators $\{M_{10}, M_{11}, M_{01}, M_{00}, A_{\mathrm{tr}}|_{U_{++}}\}$ over both $\mathbb{F}_{P_1}$ and $\mathbb{F}_2$, every large-order shift (cyclic, multiplicative $\mathbb{F}_{q^2}^\times$ vs. $\mathbb{F}_q^\times\times\mathbb{F}_q^\times$, non-$V_2$ additive, and $\operatorname{Frob}_2$) produces **full $\Theta(q^2)$ Sylvester and Stein displacement rank** (`52–65/65` on `GF(8)`, `232–257/257` on `GF(16)`, `71–72/73` on $A_{\mathrm{tr}}|_{U_{++}}$). Only the order-2 $V_2$ involutions give rank `0` (Sylvester kernel dim $\ge N^2/2$, mere constant-factor block-diagonalization).
- **Kronecker, Polar, & 4-Way Tucker Slice Ranks:** Affine $M_{10}$ hits **100% full rank** over $\mathbb{F}_{P_1}$ across standard $(a,b)\times(x_0,x_1)$, Kronecker K1/K2, polar $(a,\mathrm{rad})\times(b,\mathrm{ang})$, and all 4 Tucker mode unfoldings (`64/64`, `56/56`, `(8,8,8,8)` on `GF(8)`; `256/256`, `240/240`, `(16,16,16,16)` on `GF(16)`) and $\ge q^2 - 1$ over $\mathbb{F}_2$.
- **Unconditional I/O Floor & Block-Wiedemann $\beta$-Cancellation:** Explicitly forming $M_i \cdot V$ ($q^2 \times q^\beta$) unconditionally requires $\Omega(q^{2+\beta})$ bit operations — already matched by [zhang2026binarydlog](../papers/zhang2026binarydlog.md) §13 Lemma 6.1 ($q^{2+\beta+o(1)}$, verified bit-for-bit over $\mathbb{Z}$ and $\mathbb{F}_2$ on $k_0 = \mathbb{F}_4, H_0 = 2, N = 16, B = 4$, since $a_0 = q^{o(1)}$). Inside Coppersmith Block Wiedemann ($K_{\mathrm{bw}} = \Theta(q^{2-\beta})$), $\beta$ cancels identically: $(2-\beta)+(2+\beta) = 4$ ($n^8$ over $\mathbb{F}_2/\mathbb{F}_p$ with strictly worse space $q^{2+\beta}$ for $\beta > 0$, and $q^{9/2} = n^9$ over $\mathbb{Z}/L\mathbb{Z}$).

---

## 3. Exp B3 — Mod-$2^J$ Non-Membership & Density Without $\Psi$

- **Non-Membership in $(\mathbb{Z}/2^J\mathbb{Z})[A_{\mathrm{tr}}]$:** Mod-2 rank jumps upon adding $\{R_{ij}\}$ (`14 -> 15` on `GF(8) |G|=8`; `30 -> 40` on `GF(16) |G|=12`; `6 -> 12` on `GF(16) |G|=20`), and exact minimal-$v_2$ echelonization proves $R_{0,1}$, $d = I + 2 R_{0,1}$, and $B = d^{-1} \bmod 2^J$ **all fail membership in $(\mathbb{Z}/2^J\mathbb{Z})[A_{\mathrm{tr}}]$** across all three curves.
- **2-Adic Non-Saturation & 99–100% Density:** On `GF(16) |G|=12`, word-length span reaches `73/73` over $\mathbb{Q}$ (`rk_2 = 68/73`) by length `4`, yet $B = (I + 2 R_{0,1})^{-1} \bmod 2^8$ has `73/73` dense rational coordinates and **both $B$ and $R_{0,1}^3$ fail to lie in the $(\mathbb{Z}/2^8\mathbb{Z})$-span of all 136 length-$\le 4$ words**. Euler squares $R_{0,1}^2 \bmod 2^J$ and $B \bmod 2^J$ hit `98.7%–100%` matrix density immediately (`441/441`, `5260–5310/5329`).
- **Complexity Walls ($J = q^m, K = q^{2-m}$):** Horner ($q^6 = n^{12}$), Paterson–Stockmeyer ($q^{4+m}$ space or $n^{12}$ time), implicit Euler product ($q^{4+m} > q^4 = n^8$), and dense length-$\le 4$ word expansion ($q^6 = n^{12}$) all fail to beat `(8, 4)`.

## Revisit Criteria
Together with Direction 1 and the Maximal-Order Trace Theorem, Option B closes Zhang's $E_1 / \mathbb{F}_q$ returning-algebra paradigm for beating `(8, 4)` unconditionally; revisit only if a genuinely new incidence geometry outside Zhang's four-chart elliptic family is constructed.

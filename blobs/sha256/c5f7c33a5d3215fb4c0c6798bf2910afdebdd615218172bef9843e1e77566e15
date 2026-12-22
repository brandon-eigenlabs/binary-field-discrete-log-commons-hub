---
id: las-vegas-returning-algebra-and-generic-fmm-barriers
title: "Negative Result: Las Vegas Returning-Algebra Single-Row, Generic-FMM, and Multi-Level Barriers"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, vassilevskawilliams2012multiplying, legall2012rectangular]
submissions: []
relations:
  - { rel: refutes, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: extends, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Negative Result: Las Vegas Returning-Algebra Single-Row, Generic-FMM, and Multi-Level Barriers

> **Navigation:** [Home](../README.md) · [Blocked Carry Tables](../concepts/blocked-carry-tables-and-tensor-power-jumps.md) · [Revised Barriers](las-vegas-8-4-barriers-n4-n2-tisp.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Refuted Hypotheses & Scope

To enter the open Las Vegas Pareto regions **Gap A ($S \in (4, 5)$, $T \in (7, 8)$)** and **Gap B ($S > 6$, $T < 6.589$)** without black-box premises, two natural strategies arise: (1) extracting a fixed polynomial clearing factor $c_B = \operatorname{poly}(q)$ for returning-operator multiplication via a single coordinate row (or order-4 point $Q_4$) on one of the four quartic-secant charts, and (2) accelerating the returning-operator multiplication tensor via generic $k$-block fast matrix multiplication (FMM) over `lem:coded` or multi-level $L \ge 2$ binary jumps.

**Verdict (`20,638 / 20,638` exact Python & AST 0-float `Fraction` assertions PASS):** **NO-GO** for single coordinate rows / $Q_4$, generic $k$-block FMM over `lem:coded`, zero-FMM Pass-1 accumulation, and multi-level $L \ge 2$ binary jumps — accompanied by **four positive structural results** (complete 4-chart `0`-diff taxonomy on $E_1 / \mathbb{F}_{16}$ and $E_1 / \mathbb{F}_{32}$, Le Gall 2012 clearance of Obstruction 3, a new 3-block $\frac{4}{3}\omega \le \frac{19}{6}$ contraction, and exact decoding of `Holindauer`'s frontier).

## Verified Positive Foundations

1. **Complete 4-Chart `0`-Diff Taxonomy on Both $E_1 / \mathbb{F}_{16}$ (`|G| = 12`) and $E_1 / \mathbb{F}_{32}$ (`|G| = 28`):**
   - **Chart `10`** ($\mathbb{P}^1(k_2) \to \mathbb{P}^1(k)^2$, $t \in T_1$, $r \in T_0$, `cov0 + grid1`): `0` Proposition 5.2(2) diffs and `0` dual symmetry diffs on both curves.
   - **Chart `11`** ($\mathbb{P}^1(k_2) \to \mathbb{P}^1(k)^2$, `cov1 + grid1`): `0` diffs; `cov1(u + Z) = cov1(u) + 1`, `tan11 = {(D, E + Z) : (D, E) in tan10}`, and `P_EZ * SY11 * P_EZ` commutes with `SY10` on $Y$ on both curves.
   - **Chart `01` on $N_{\mathrm{coset}}$** ($\mathbb{P}^1(k)^2 \to \mathbb{P}^1(k_2)$, $t \in N_{\mathrm{coset}} = \{t : t + \sigma t = Z\}$, $r \in T_0$): **completely resolves the 8 boundary-branch diffs** ($\pm q^2/\rho^2$) of naive $\mathcal{D}_0 = \{[t] + [-t]\}$ (since `cov1` is unramified on $N_{\mathrm{coset}}$ with $O, Z, \pm Q_4 \notin N_{\mathrm{coset}}$), giving **exact `0` `Sym_P` and `0` `Sym_Q` diffs** on both $\mathbb{F}_{16}$ and $\mathbb{F}_{32}$.
   - **Chart `00`** ($\mathbb{P}^1(k)^2 \to \mathbb{P}^1(k)^2$, $t \in N_{\mathrm{coset}}$, $r \in G$): verified $k$-linear projective maps $F_g$ matching all $|N_{\mathrm{coset}}|$ points on both curves.
2. **Cyclicity & Unramified Proof for Zhang's Sparse `A_tr`:** On $E_1 / \mathbb{F}_{16}$ (`|G| = 12`), $\dim \mathbb{Q}[A_{\mathrm{tr}}] = 73 = \dim U_{00}$ and $\mu_{A_{\mathrm{tr}}}$ is separable modulo both `2939` and `655273` ($\gcd(\mu, \mu') = 1$). Therefore those large prime denominators arise purely from single-row eigenvector evaluations $\prod_k (v_k)_{r_0}$, **not** from $\operatorname{disc}(\mathcal{S})$.
3. **Obstruction 3 Cleared for $m \le 6/17$ by Le Gall 2012:** While Pass-1 scalar accumulation $\Sigma = \sum_{t=0}^{K-1} 2^{tJ} (u_c \cdot r_t)$ (`U_c R` bit-slice bijection) costs $q^4 = n^8$ schoolbook (ruling out zero-FMM `(15/2, 32/7)`), square VW12 reduces it to $T_q = 4 - \frac{5}{8}m$ (`(123/16, 9/2)` at $m = 1/4$) and classical rectangular [legall2012rectangular](../papers/legall2012rectangular.md) ($\alpha = 3/10$) **100% clears it** to exact $q^{4 - m}$ in $q^{2 + m}$ space for all $m \le \frac{2\alpha}{2 - \alpha} = \frac{6}{17} \approx 0.3529$.
4. **New 3-Block Coded-Sum Contraction & $H = 1$ Bluestein Transform:** Splitting 2-input `lem:coded` into 3 bit-blocks $K = \sum_{q^{o(1)}} K_1 \otimes K_2 \otimes K_3$ ($N_i = q^{2/3}$) reduces generic contraction via ONE square MM $\langle q^{4/3}, q^{4/3}, q^{4/3}\rangle$ from `27/8 = 3.375` down to **$\tau = \frac{4}{3}\omega \le \frac{19}{6} \approx 3.1667$** (VW12 only, $q^{8/3}$ space; strict improvement of `5/24`). At $H = 1$ ($k_0 = k = \mathbb{F}_{2^l}$), Bluestein's identity $2ue = u^2 + e^2 - (u - e)^2$ executes the Teichmüller transform in $q^{2+o(1)}$ time/space (verified bit-for-bit on $\mathbb{F}_8, \mathbb{F}_{16}$).

## Five Quantified Barriers Blocking Naive Approaches

1. **Single-Coordinate-Row & Order-4 Point $Q_4$ Denominator Blowup (Obstruction 1):**
   - Chart `10` at $x_* = B_1^{1/4}$ gives clean `c_B = 72` **only** on degenerate $E_1 / \mathbb{F}_8$ (`|G| = 4`, $R_* = Q_4$). On generic curves:
     - $E_1 / \mathbb{F}_8$ (`|G| = 8`): `max_den = 520 = 8 * 5 * 13` at $x_*$ (not $q\rho = 72$).
     - $E_1 / \mathbb{F}_{16}$ (`|G| = 12`): Chart `10` at $x_*$ hits prime **`655273`** (`E_0[0,0] = -20052601 / (16 * 655273)`); $g = Q_4$ hits `34608 = 16 * 3 * 7 * 103`; Chart `11` `U_00` hits prime **`2939`**; `Y_00` row `(D_*, D_*)` has a pivot-free RREF proof showing `2 * row1 in W_0 cap Z^81` yet the unique operator in $\mathcal{S}$ has entry `[1, 1]` with denominator $> 10^8$.
     - $E_1 / \mathbb{F}_{16}$ (`|G| = 16`): $Q_4$ drops rank (`65 < 73`); `|G| = 20`: $g = Q_4$ hits `20459632 = 16 * 1278727` (**`1278727`** prime).
     - $E_1 / \mathbb{F}_{16}$ (`|G| = 12`) $N_{\mathrm{coset}}$ Chart `01` (`cov1`) at branch row `r = 32`: only the 4 circle transfer operators `{I, A_g : g in G/<±1, +Z>}` have tiny denominators `[1, 17]`; the remaining 69 dimensions hit prime **`631`**.
2. **Strassen 1988 Generic-Block Asymptotic-Rank Barrier (Obstruction 2A):**
   - Every single-MM $k$-block contraction of $K_1 \otimes \cdots \otimes K_k$ reduces to the 3-block simplex $a_1 + a_2 + a_3 = 2$ and hits Strassen's 1988 generic asymptotic-rank bound $\tau = \frac{4}{3}\omega \approx 3.1638$.
   - Exhaustive exact `Fraction` sweeps over the full 5D batched 3-block grid $(a_1, a_2, a_3, j, r)$ — even with precomputed $P$ plus [legall2012rectangular](../papers/legall2012rectangular.md) Table 1 and [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md) — yield **`0` strictly non-dominated points** (best `T = 711861/100000 ≈ 7.119`, dominated by `(7, 5)`). Even under ideal $\omega = 2$, 2-block and 3-block generic contractions yield **`0` Gap A hits**, and beating `5d94c711` in Gap B requires $\omega < 6589/3200 \approx 2.059$.
3. **Multi-Level $L \ge 2$ Binary-Jump Pass-1 Collapse Theorem:**
   - Although the short-carry recurrence alone with $\tau = 19/6$ at $L = 6$ gives $T_q = 23/7$ ($T = 46/7 \approx 6.571 < 6.589$), Pass-1 scalar reconstruction $u_c \cdot X_{L+1} \bmod 2^{q^2}$ collapses $L \ge 2$ back to $L = 1$: materializing $u_c B_k$ for $k \ge 2$ costs $\ge q^{2 + j_k} > q^{T_q}$, while expanding $B_1 R_1 \cdots R_L$ yields $q^{2 - j_1}$ strictly disjoint radix-$2^{J_1}$ blocks (verified bit-for-bit on a 256-bit $L = 2$ exact system), costing $q^{T_q + (L-1)(4-\tau)/(L+1)} > q^{T_q}$.
4. **Exact Decoding of All 8 `Holindauer` Submissions Proves Structured Elementary $b = 3/2$:**
   - Hyperbola family (`362bd6f9` $b = 3/2$, `88322148` $b = 8119/6250$, `ab256c72` $b = 16229/12500$): $(T_q, S_q) = (2 + b, 4/b)$, $(T_q - 2) S_q = 4$.
   - Carry-block family (`85c319b6` $m = 1/2$, `1f2584d6` $m = 3/5$, `a29dd095` $m = 51/80$): $(T_q, S_q) = (4 - m, 2 + m)$ with **identical** slack $\varepsilon = 3173/50000$ ($m + b = 96827/50000$).
   - `5d94c711` ($b = 2583/2000$): $(T_q, S_q) = (2 + b + 3/1000, 3)$.
   - Because `362bd6f9` achieves $b = 3/2$ elementarily (no `dyadic.md` / `universal.md`, zero FMM), the multiplication-tensor speedup **cannot** come from generic $k$-block FMM (which gives $\tau = 4$ schoolbook and $\tau \ge 19/6$ VW12); it must exploit **algebraic/low-rank structure of the returning-operator multiplication tensor itself**.
5. **Non-Algebra `LV` & Power-Basis Barriers:** On Zhang's `(8, 4)` unstructured matrix $A = B_0 + 2UK$, batching `v -> Av` cannot beat $q^4$ Krylov or $q^4$-bit $A^{-1} \bmod 2^J$. On $\mathcal{A}_{00}$ for $E_1 / \mathbb{F}_8$ ($\dim 21$), `E_int` is $80.8\%$ dense and $\mu_{R_{01}}$ has an irreducible Galois factor of degree $\ge 18$ (`[1, 1, 18]` mod `107`), ruling out small-degree $\mathbb{Q}$-diagonalization.

## Conditional GO Thresholds & Active Sprint-3 Direction

- **Gap A (`m = 1/4`, `S = 9/2`):** requires amortized structured multiplication exponent $\tau_{\mathrm{am}}(1/4) \le 2$ for **`(15/2, 9/2)`** (with LG12 Obstruction 3 cleared) or $\tau_{\mathrm{am}}(1/4) \le 67/32 = 2.09375$ for VW12-only **`(123/16, 9/2)`**.
- **Gap B (`S > 6`, `T < 6.589`):** single-level binary jumps require $\tau < 2589/1000 = 2.589$.
- **Active path:** Replace single coordinate rows with non-point geometric functionals $\ell$ / Chart `01` bridge $C = N_j : Y \to V$ / 2-parameter geometric bases extending $\{I, A_g\}$, and isolate the exact elementary $b = 3/2$ bilinear tensor mechanism underlying `(2 + b, 4/b)` and `(4 - m, 2 + m)`.

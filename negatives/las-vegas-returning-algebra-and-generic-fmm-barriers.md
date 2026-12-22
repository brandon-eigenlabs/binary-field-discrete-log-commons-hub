---
id: las-vegas-returning-algebra-and-generic-fmm-barriers
title: "Negative Result: Las Vegas Returning-Algebra Single-Row, Generic-FMM, and Multi-Level Barriers"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, vassilevskawilliams2012multiplying, legall2012rectangular, alder1981algorithmic, strassen1988asymptotic, dixon1982exact, casacuberta2022faster]
submissions: []
relations:
  - { rel: refutes, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: extends, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
  - { rel: bounds, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
  - { rel: extends, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
---

# Negative Result: Las Vegas Returning-Algebra Pencil-of-Quadrics, Generic-FMM, and Multi-Level Barriers

> **Navigation:** [Home](../README.md) · [Streamed-B Gap A](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md) · [Blocked Carry Tables](../concepts/blocked-carry-tables-and-tensor-power-jumps.md) · [Revised Barriers](las-vegas-8-4-barriers-n4-n2-tisp.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Refuted Hypotheses & Scope

To enter the open Las Vegas Pareto regions **Gap A ($S \in (4, 5)$, $T \in (7, 8)$)** and **Gap B ($S > 6$, $T < 6.589$)** without black-box premises, two natural strategies arise: (1) extracting a fixed polynomial clearing factor $c_B = \operatorname{poly}(q)$ for returning-operator multiplication via a single coordinate row, geometric functional, or quadric chart inside Zhang's elliptic quartic pencil $\jmath(X) \subset \mathbb{P}^3(k)$, and (2) accelerating the returning-operator multiplication tensor via generic $k$-block fast matrix multiplication (FMM) over `lem:coded` or multi-level $L \ge 2$ binary jumps.

**Verdict (`41,119 / 41,119` exact Python & AST 0-float `Fraction` assertions PASS across 13 verification scripts):** **NO-GO** for ANY single-row or geometric-functional realization across the **entire $q + 1 = 17$ quadric pencil** of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$ (as well as shifted $D_4 = 3[O]+[Z]$, 2-isogeny, and quadratic twist swap), generic $k$-block FMM over `lem:coded`, zero-FMM Pass-1 accumulation, and multi-level $L \ge 2$ binary jumps — accompanied by **one major positive breakthrough** (**Obstruction 2 CRACKED for Gap A** via [Streamed-$B$ / Stored-$R$](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md), achieving `(31/4, 62/13)` using ONLY VW12) and four supporting structural results.

## Verified Positive Foundations

1. **Complete 4-Chart `0`-Diff Taxonomy on Both $E_1 / \mathbb{F}_{16}$ (`|G| = 12`) and $E_1 / \mathbb{F}_{32}$ (`|G| = 28`):**
   - **Chart `10`** ($\mathbb{P}^1(k_2) \to \mathbb{P}^1(k)^2$, $t \in T_1$, $r \in T_0$, `cov0 + grid1`): `0` Proposition 5.2(2) diffs and `0` dual symmetry diffs on both curves.
   - **Chart `11`** ($\mathbb{P}^1(k_2) \to \mathbb{P}^1(k)^2$, `cov1 + grid1`): `0` diffs; `cov1(u + Z) = cov1(u) + 1`, `tan11 = {(D, E + Z) : (D, E) in tan10}`, and `P_EZ * SY11 * P_EZ` commutes with `SY10` on $Y$ on both curves.
   - **Chart `01` on $N_{\mathrm{coset}}$** ($\mathbb{P}^1(k)^2 \to \mathbb{P}^1(k_2)$, $t \in N_{\mathrm{coset}} = \{t : t + \sigma t = Z\}$, $r \in T_0$): **completely resolves the 8 boundary-branch diffs** ($\pm q^2/\rho^2$) of naive $\mathcal{D}_0 = \{[t] + [-t]\}$ (since `cov1` is unramified on $N_{\mathrm{coset}}$ with $O, Z, \pm Q_4 \notin N_{\mathrm{coset}}$), giving **exact `0` `Sym_P` and `0` `Sym_Q` diffs** on both $\mathbb{F}_{16}$ and $\mathbb{F}_{32}$.
   - **Chart `00`** ($\mathbb{P}^1(k)^2 \to \mathbb{P}^1(k)^2$, $t \in N_{\mathrm{coset}}$, $r \in G$): verified $k$-linear projective maps $F_g$ matching all $|N_{\mathrm{coset}}|$ points on both curves.
2. **Cyclicity & Unramified Proof for Zhang's Sparse `A_tr`:** On $E_1 / \mathbb{F}_{16}$ (`|G| = 12`), $\dim \mathbb{Q}[A_{\mathrm{tr}}] = 73 = \dim U_{00}$ and $\mu_{A_{\mathrm{tr}}}$ is separable modulo both `2939` and `655273` ($\gcd(\mu, \mu') = 1$). Therefore those large prime denominators arise purely from single-row eigenvector evaluations $\prod_k (v_k)_{r_0}$, **not** from $\operatorname{disc}(\mathcal{S})$.
3. **Obstruction 3 Cleared for $m \le 6/17$ by Le Gall 2012:** While Pass-1 scalar accumulation $\Sigma = \sum_{t=0}^{K-1} 2^{tJ} (u_c \cdot r_t)$ (`U_c R` bit-slice bijection) costs $q^4 = n^8$ schoolbook (ruling out zero-FMM `(15/2, 32/7)`), square VW12 reduces it to $T_q = 4 - \frac{5}{8}m$ (`(123/16, 9/2)` at $m = 1/4$) and classical rectangular [legall2012rectangular](../papers/legall2012rectangular.md) ($\alpha = 3/10$) **100% clears it** to exact $q^{4 - m}$ in $q^{2 + m}$ space for all $m \le \frac{2\alpha}{2 - \alpha} = \frac{6}{17} \approx 0.3529$.
4. **New 3-Block Coded-Sum Contraction & $H = 1$ Bluestein Transform:** Splitting 2-input `lem:coded` into 3 bit-blocks $K = \sum_{q^{o(1)}} K_1 \otimes K_2 \otimes K_3$ ($N_i = q^{2/3}$) reduces generic contraction via ONE square MM $\langle q^{4/3}, q^{4/3}, q^{4/3}\rangle$ from `27/8 = 3.375` down to **$\tau = \frac{4}{3}\omega \le \frac{19}{6} \approx 3.1667$** (VW12 only, $q^{8/3}$ space; strict improvement of `5/24`). At $H = 1$ ($k_0 = k = \mathbb{F}_{2^l}$), Bluestein's identity $2ue = u^2 + e^2 - (u - e)^2$ executes the Teichmüller transform in $q^{2+o(1)}$ time/space (verified bit-for-bit on $\mathbb{F}_8, \mathbb{F}_{16}$).

## Six Quantified Barriers Blocking Naive Approaches

1. **Exhaustive Pencil-of-Quadrics & $\mathbb{Q} \times K_{72}$ Irreducibility Theorem (Obstruction 1 — `20,324 / 20,324` PASS):**
   - **Exact $\mathbb{Q}$-factorization (Cantor–Zassenhaus DDF):** On **both** $E_1 / \mathbb{F}_{16}$ (`|G| = 12`: mod `101` `[1, 4, 7, 61]`, mod `107` `[1, 2, 30, 40]`) and $E_1 / \mathbb{F}_{16}$ (`|G| = 20`: mod `101` `[1, 12, 60]`, mod `109` `[1, 1, 1, 1, 5, 64]`), common nontrivial subset sums are $\{0, 72\}$, proving **$\mathcal{S} \cong \mathbb{Q} \times K_{72}$ with $K_{72}$ a single irreducible degree-72 number field over $\mathbb{Q}$** (whereas $E_1 / \mathbb{F}_8$ `|G| = 8` splits as $\mathbb{Q} \times \mathbb{Q} \times K_{19}$, explaining why `GF(8)` exhibited deceptively small denominators like `520 = 8 * 5 * 13`).
   - **Basis-independent trace proof:** On `U_{++}`, `A_{R_*}` stays degree `73` and squarefree mod `655273`, `2939`, and `184409`, yet those primes drop `rank(L_r)` on `6/73`, `6/73`, and `4/73` rows respectively and appear directly in basis-independent traces (`Tr(E_0) = -47635340/655273`, `Tr(E_3) = 194190405/(2*11*184409)` at `x_*`; `8*11*2939*184409` at `{0, inf}`) — confirming they are prime ideals dividing $\operatorname{Norm}_{K_{72}/\mathbb{Q}}((v)_r)$.
   - **Complete $q + 1 = 17$ quadric pencil of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$ (`4,369` points):** Exact classification yields `2` singular cones (`V_Z = (1,0,0,11)` at $\lambda = 12$; `V_O = (0,0,1,0)` at $\lambda = \infty$) + `10` split quadrics (`5` `DP_comm = True` coset `01`: $\lambda \in \{2,4,6,13,15\}$; `5` `DP_comm = False` coset `00`: $\lambda \in \{1,3,7,10,14\}$) + `5` non-split quadrics (`Q_0, Q_5, Q_8, Q_9, Q_11`). Exhaustive scanning yields **`0 / 365` smooth rows** across all 5 non-split quadrics (`Q_0 -> 2*11*184409`, `Q_5 -> 16*17*23*389*10139`, `Q_8 -> >10^{12}`, `Q_9 -> 2*503*10111`, `Q_11 -> 2*655273`), **`0 / 81`** on `Y_{++}` (`((4,1),(5,1)) -> 655273`, `((6,1),(6,1)) -> 3*2939`), **`0 / 72`** on `Y_{+-}`, **`0`** on both cones, **`0 / 73`** on `tan10`-matched `cov1(t - om + r)` `V_{00}` (`3*32329`), **`0 / 114`** named/cell geometric functionals + **`0 / 3`** `V_72` quotients + **`0 / 18`** non-single-row functionals, **`0`** for $c_Z = Q_4$ (`|G| = 12, 20`) and `|G| = 16, 24`, and circle-family span rank only `3 / 73` across all `24` valid shifts $P_1 \in G \cup N_{\mathrm{coset}}$.
   - **Shifted $D_4 = 3[O] + [Z]$, 2-isogeny, and quadratic twist:** The mixed-cover `(cov0, cov1)` embedding ($D_4 = 3[O]+[Z]$) retains `4` irreducible boundary-boundary diffs (`ii=0, ib=0, bb=4`); the 2-isogeny $E_2 = E_1 / \langle Z\rangle \cong E_1^{(2)}$ is Frobenius-conjugate with identical algebra; swapping $E_1 \leftrightarrow \tilde E_1$ gives $|\tilde E_1(k)| = 22 \equiv 2 \pmod 4$ (breaking $4 \mid |G|$ and odd $|T_0|$).
2. **Raw `U_{00}` / Ambient $P$-Basis Density & Full Slice Rank (`products.md` Top-Down Audit):**
   - Even on degenerate $E_1 / \mathbb{F}_8$ (`|G| = 4`, `c_B = 72`), the `21 x 21 x 21` multiplication tensor `72 * E_int` is **80.8% dense** (`7,485 / 9,261` nonzeros; ambient `65 x 65` lift **87.9% dense**) with **all 21 slices full rank 21** (same on `GF(8) |G|=8`: `78.4%` dense, all 21 slices full rank 21, `c_B = 520 = 8*5*13`). On `GF(16) |G|=12`, `deg <= 2` in $\{R_{i,j}\}$ spans `73/73` with `73/73` dense multiplication and `71/73` denominators $> 10^{12}$, while $\{R_{i,j}\}$ alone has at most $\binom{|T_0|/2+1}{2}+1 \le q^2/32 \ll q^2/4$ generators.
3. **Strassen 1988 Generic-Block Asymptotic-Rank Barrier (Obstruction 2A):**
   - Every single-MM $k$-block contraction of $K_1 \otimes \cdots \otimes K_k$ reduces to the 3-block simplex $a_1 + a_2 + a_3 = 2$ and hits Strassen's 1988 generic asymptotic-rank bound $\tau = \frac{4}{3}\omega \approx 3.1638$.
   - Exhaustive exact `Fraction` sweeps over the full 5D batched 3-block grid $(a_1, a_2, a_3, j, r)$ — even with precomputed $P$ plus [legall2012rectangular](../papers/legall2012rectangular.md) Table 1 and [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md) — yield **`0` strictly non-dominated points** (best `T = 711861/100000 ≈ 7.119`, dominated by `(7, 5)`). Even under ideal $\omega = 2$, 2-block and 3-block generic contractions yield **`0` Gap A hits**, and beating `5d94c711` in Gap B requires $\omega < 6589/3200 \approx 2.059$.
4. **Multi-Level $L \ge 2$ Binary-Jump Pass-1 Collapse Theorem:**
   - Although the short-carry recurrence alone with $\tau = 19/6$ at $L = 6$ gives $T_q = 23/7$ ($T = 46/7 \approx 6.571 < 6.589$), Pass-1 scalar reconstruction $u_c \cdot X_{L+1} \bmod 2^{q^2}$ collapses $L \ge 2$ back to $L = 1$: materializing $u_c B_k$ for $k \ge 2$ costs $\ge q^{2 + j_k} > q^{T_q}$, while expanding $B_1 R_1 \cdots R_L$ yields $q^{2 - j_1}$ strictly disjoint radix-$2^{J_1}$ blocks (verified bit-for-bit on a 256-bit $L = 2$ exact system), costing $q^{T_q + (L-1)(4-\tau)/(L+1)} > q^{T_q}$.
5. **Exact Decoding of All 8 `Holindauer` Submissions Proves Structured Elementary $b = 3/2$:**
   - Hyperbola family (`362bd6f9` $b = 3/2$, `88322148` $b = 8119/6250$, `ab256c72` $b = 16229/12500$): $(T_q, S_q) = (2 + b, 4/b)$, $(T_q - 2) S_q = 4$.
   - Carry-block family (`85c319b6` $m = 1/2$, `1f2584d6` $m = 3/5$, `a29dd095` $m = 51/80$): $(T_q, S_q) = (4 - m, 2 + m)$ with **identical** slack $\varepsilon = 3173/50000$ ($m + b = 96827/50000$).
   - `5d94c711` ($b = 2583/2000$): $(T_q, S_q) = (2 + b + 3/1000, 3)$.
   - Because `362bd6f9` achieves $b = 3/2$ elementarily (no `dyadic.md` / `universal.md`, zero FMM), its multiplication speedup must come from a non-`U_{00}` structured representation.
6. **Non-Algebra `LV` & Power-Basis Barriers:** On Zhang's `(8, 4)` unstructured matrix $A = B_0 + 2UK$, batching `v -> Av` cannot beat $q^4$ Krylov or $q^4$-bit $A^{-1} \bmod 2^J$; power-basis storage of $\mu_{A_{\mathrm{tr}}}$ over $\mathbb{Z}$ takes $q^4 = n^8$ bits.

## Edition 008 Extension & Impact on Search Strategy

- **Single-row Obstruction 1 completely closed (`test9`, Edition 008):** See [maximal-order-trace-and-blackbox-sparse-barriers.md](maximal-order-trace-and-blackbox-sparse-barriers.md) for the Order-Independent Maximal-Order Trace Theorem (`0 / 257` across all 4 $V_2$-eigenspaces of $U$, `0 / 81` on direct $Y_{++}$ including true $\mathrm{cov}_1$ branch orbits `(b+, b+)` and `(b+, b-)`, and the $\Omega(N^2) = \Omega(n^8)$ Black-Box Sparse Quadratic Wall).
- **Pivot to 3 New Literature-Anchored Las Vegas Directions:** [Multi-Row Coprime-Ideal Embeddings](../leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md), [Transitive Association-Scheme Incidences](../leads/transitive-association-scheme-and-equivariant-incidences.md), and [Genus-2 Kummer Presentations Below $q = n^2$](../leads/genus-two-kummer-presentations-below-n2-base.md).

### Prior Edition 007 Notes

- **Obstruction 2 (Gap A) is CLOSED:** Thanks to [Streamed-$B$ / Stored-$R$](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md) (`(31/4, 62/13)` VW12-only, `20,795/20,795` PASS), entering Gap A **no longer requires $b = 3/2$ or tensor powers** — ANY cleared 2-input `lem:coded` multiplication tensor for $\mathcal{S}$ suffices!
- **Obstruction 1 is the sole remaining blocker:** Because every single-row realization across the entire $17$-quadric pencil of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$, shifted $D_4$, 2-isogeny, and twist swap is refuted, cracking Obstruction 1 requires a genuinely non-pencil / non-single-row realization of $\mathcal{S}$ (or an alternative algebraic reduction avoiding single-row $\Phi_\ell^{-1}$ altogether).

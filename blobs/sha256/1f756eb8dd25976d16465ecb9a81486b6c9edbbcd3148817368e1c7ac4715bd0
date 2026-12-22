---
id: maximal-order-trace-and-blackbox-sparse-barriers
title: "Negative Result: Maximal-Order Trace Obstruction Across All V_2-Eigenspaces and the Black-Box Sparse Quadratic Wall"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, dixon1982exact, wiedemann1986solving, coppersmith1994solving, kaltofen1995analysis, villard1997further, storjohann2005shifted, eberly2006sparse, eberly2007faster, peng2021solving, casacuberta2022faster, alder1981algorithmic, strassen1988asymptotic]
submissions: []
relations:
  - { rel: extends, target: negatives/las-vegas-returning-algebra-and-generic-fmm-barriers.md }
  - { rel: extends, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
  - { rel: bounds, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
  - { rel: motivates, target: leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md }
  - { rel: motivates, target: leads/transitive-association-scheme-and-equivariant-incidences.md }
  - { rel: motivates, target: leads/genus-two-kummer-presentations-below-n2-base.md }
---

# Negative Result: Maximal-Order Trace Obstruction Across All $V_2$-Eigenspaces and the Black-Box Sparse Quadratic Wall

> **Navigation:** [Home](../README.md) · [Pencil & Generic-FMM Barriers](las-vegas-returning-algebra-and-generic-fmm-barriers.md) · [Streamed-B Gap A](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md) · [New Lead: Multi-Row Coprime Ideals](../leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md) · [New Lead: Association Schemes](../leads/transitive-association-scheme-and-equivariant-incidences.md) · [New Lead: Genus-2 Kummer](../leads/genus-two-kummer-presentations-below-n2-base.md)

## Refuted Hypotheses & Scope

Following Edition 007's refutation of single coordinate rows across the 17-quadric pencil of $\jmath(X) \subset \mathbb{P}^3(\mathbb{F}_{16})$, two final questions remained for single-row Obstruction 1 and for black-box sparse linear solvers on Zhang's $N = \Theta(q^2) = n^{4+o(1)}$ system:

1. Could a $\operatorname{poly}(q)$ single-row clearing factor $c_B$ hide in (a) one of the **other three $V_2$-eigenspaces** of $U = \mathbb{P}^1(k_2)$ (`(+, -)`, `(-, +)`, `(-, -)`), (b) **direct $Y_{++}$ (`dim 81`, without pulling back through $M_0$)** — especially at the true $\mathrm{cov}_1$ branch orbits $(b_+, b_+)$ and $(b_+, b_-)$ where $b_\pm = \mathrm{cov}_1(\pm Q_4)$ — or (c) the abelian Hecke translation algebra $\mathbb{Z}[E_1(k_2)]^+$?
2. Can modern sub-$\omega$ **black-box sparse linear solvers** — [dixon1982exact](../papers/dixon1982exact.md), [wiedemann1986solving](../papers/wiedemann1986solving.md), [coppersmith1994solving](../papers/coppersmith1994solving.md), [storjohann2005shifted](../papers/storjohann2005shifted.md), [eberly2006sparse](../papers/eberly2006sparse.md), [eberly2007faster](../papers/eberly2007faster.md), [peng2021solving](../papers/peng2021solving.md), or [casacuberta2022faster](../papers/casacuberta2022faster.md) ($O(N^{2.2131})$ over finite fields) — beat `(8, 4)` or enter Las Vegas Gap A ($4 < S < 5$) / Gap B ($S > 6, T < 6.589$) without using the returning-operator algebra $\mathcal{S}$?

**Verdict (`172 / 172` new AST 0-float exact assertions PASS in `test9_maximal_order_and_2row_snf.py`; `41291` cumulative verified Las Vegas assertions):** **UNCONDITIONAL NO-GO** for both. Every single-row coordinate realization on $U$ (`0 / 257` across all four $V_2$-eigenspaces) and direct $Y_{++}$ (`0 / 81`) is blocked by an **order-independent algebraic number-theoretic obstruction**, and every general black-box sparse solver hits an $\Omega(N^2) = \Omega(n^8)$ quadratic wall at $N = q^2 = n^4$.

## Theorem 1 — Order-Independent Maximal-Order Trace Obstruction

Let $\mathcal{S} \cong \mathbb{Q} \times K_{72}$ be Zhang's returning-operator algebra on $E_1 / \mathbb{F}_{16}$ ($|G| \in \{12, 20\}$), acting faithfully on a lattice $\Lambda = \mathbb{Z}^d$ preserved by some integral order $\mathcal{O} \subset \mathcal{S}$. For any covector $\ell \in \Lambda^*$, define $\Phi_\ell(A) := \ell \circ A$ and let $E_j := \Phi_\ell^{-1}(e_j) \in \mathcal{S}$ be the dual coordinate basis.

**Theorem:** *Suppose $c_B \in \mathbb{Z}_{>0}$ satisfies $c_B \cdot \Lambda^* \subseteq \Phi_\ell(\mathcal{O})$ for ANY integral order $\mathcal{O} \subset \mathcal{S}$ — even the maximal order $\mathcal{O}_{\max} = \mathbb{Z} \times \mathcal{O}_{K_{72}}$. Then $c_B E_j \in \mathcal{O}_{\max}$ is algebraic integral over $\mathbb{Z}$ for every $j$, hence*
$$\operatorname{den}\bigl(\operatorname{Tr}_{\mathcal{S}/\mathbb{Q}}(E_j)\bigr) \;\Big|\; c_B \qquad \forall j.$$
*Furthermore, writing $\Lambda^* \cong \mathfrak{a}$ as a rank-$1$ fractional ideal of $\mathcal{O}$ with $\ell \leftrightarrow \alpha_\ell \in \mathfrak{a}$, the index satisfies*
$$[\Lambda^* : \mathcal{O} \cdot \ell] = [\mathfrak{a} : \mathcal{O} \cdot \alpha_\ell] \propto \bigl|\operatorname{Norm}_{K_{72}/\mathbb{Q}}(\alpha_\ell)\bigr|.$$

**Conceptual diagnosis:** Because $\operatorname{Aut}(\jmath(E_1))$ has order only $4$ ($V_2$) rather than acting transitively on $U$ or $Y$, $\Lambda^*$ is **not** generated as a free rank-$1$ $\mathcal{O}$-module by any coordinate row (in contrast to a transitive association scheme / Bose–Mesner algebra, where $\sum A_j = J$ gives $c_B = 1$ automatically). Consequently, $\operatorname{Norm}_{K_{72}/\mathbb{Q}}(\alpha_\ell)$ unavoidably acquires huge uncontrolled prime ideals (`655273`, `184409`, `2939`, `11951243`, $> 10^{12}$).

## Exhaustive Empirical Verification (`test9_maximal_order_and_2row_snf.py`, AST 0-Float Clean)

1. **All Four $V_2$-Eigenspaces of $U = \mathbb{P}^1(k_2)$ (`0 / 257` smooth rows on $E_1 / \mathbb{F}_{16}$, $|G| = 12$):**
   - `U_(+1, +1)`: $\dim = 73$, $\deg(\mu) = 73$, DDF mod `101`: `[1, 4, 7, 61]`, mod `107`: `[1, 2, 30, 40]` ($\mathcal{S} \cong \mathbb{Q} \times K_{72}$), **`0 / 73`** smooth rows.
   - `U_(+1, -1)`: $\dim = 64$, $\deg(\mu) = 64$, DDF mod `101`: `[3, 61]`, mod `107`: `[1, 3, 7, 9, 44]`, **`0 / 64`** smooth rows.
   - `U_(-1, +1)`: $\dim = 56$, $\deg(\mu) = 56$, DDF mod `101`: `[1, 9, 46]`, mod `107`: `[1, 1, 6, 17, 31]`, **`0 / 56`** smooth rows.
   - `U_(-1, -1)`: $\dim = 64$, $\deg(\mu) = 64$, DDF mod `101`: `[6, 16, 42]`, mod `107`: `[1, 1, 1, 9, 18, 34]` (common subset sums `{0, 64}`, proving **single irreducible degree-64 number field $K_{64}$**), **`0 / 64`** smooth rows.
2. **Direct $Y_{++}$ (`dim 81`, NO pullback through $M_0$ — `0 / 81` smooth rows on $E_1 / \mathbb{F}_{16}$ vs. `9 / 25` on degenerate $\mathbb{F}_8$):**
   - On $E_1 / \mathbb{F}_{16}$ (`|G| = 12`), $S_Y$ has $\deg(\mu) = 74$ (`8`-dim kernel + $\mathbb{Q} \times K_{72}$). Keeping all `81` columns (testing exact two-pivot GCDs without pulling back through $M_0$) yields **`0 / 81`** smooth rows (`gcd(d_1, d_2) <= 50000`).
   - Specifically, the unique $V_2$-fixed grid point $(\infty, \infty)$ drops rank modulo `184409` (`rank = 73 < 74`), and the true $\mathrm{cov}_1$ branch orbits $(b_+, b_+)$ and $(b_+, b_-)$ ($b_+ = \mathrm{cov}_1(Q_4) = (0, 1)$, $b_- = \mathrm{cov}_1(-Q_4) = (1, 1)$, orbit size `2`) both have denominators $> 10^{12}$.
   - By contrast, on degenerate $E_1 / \mathbb{F}_8$ (`|G| = 8`, $\dim Y_{++} = 25$, $\deg(\mu) = 22$, $\mathcal{S} \cong \mathbb{Q} \times \mathbb{Q} \times K_{19}$), `9 / 25` rows appear smooth — confirming why small-field tests on $\mathbb{F}_8$ are misleading.
3. **Shared Size-$\le 2$ Orbit Hyperplane Drop (`184409`):**
   - On $U_{++}$, ALL `6` drop rows of `655273`, ALL `6` drop rows of `2939`, and ALL `4` drop rows of `184409` lie exclusively in special orbits of size $\le 2$. Because **both** $x_*$ (`r = 72`, size `1`) and $\{0, \infty\}$ (`r = 0`, size `2`) belong to `drop_rows(184409)`, stacking only those two special rows (`[L_{x_*} | L_{0, \infty}]`) STILL drops to rank `72 / 73` mod `184409` — whereas pairing $x_*$ with a generic size-4 orbit row immediately recovers full rank `73 / 73` (see [multi-row-coprime-ideal-and-non-coordinate-algebra.md](../leads/multi-row-coprime-ideal-and-non-coordinate-algebra.md)).
4. **Abelian Hecke Translation Ring $\mathbb{Z}[E_1(k_2)]^+$ Cannot Realize $\mathcal{S}$:**
   - Although the translation correspondence $T_Q f(x_1(P)) = f(x_1(P+Q)) + f(x_1(P-Q))$ on $E_1(k_2)$ satisfies $T_Q T_{Q'} = T_{Q+Q'} + T_{Q-Q'}$ with $c_B = 1$, its $\mathbb{Q}$-algebra is a product of cyclotomic fields $\mathbb{Q}(\zeta_m)^+$ and cannot embed the non-abelian/generic degree-72 field $K_{72}$ (nor preserve Zhang's plane sections, which mix $E_1(k_2)$ and its quadratic twist $\widetilde{E}_1(k_2)$).

## Theorem 2 — Black-Box Sparse Linear Algebra Quadratic Wall at $N = q^2 = n^4$

For Zhang's $N \times N$ system with $N = \Theta(q^2) = n^{4+o(1)}$, matvec time $\mu = \widetilde{O}(N)$ (via signed folds), and target modulus $\log_2 L \le n = N^{1/4}$:

| Solver Family | Primary Citation | Cost in $N$ | Exponent at $N = n^4$ | Status vs. Live Frontier |
|---|---|---|---|---|
| 1-bit $2$-adic lifting | [dixon1982exact](../papers/dixon1982exact.md) / Zhang `LV` | $(N^2, N)$ | `(8, 4)` | Live lowest-space point |
| Scalar Krylov mod $L$ | [wiedemann1986solving](../papers/wiedemann1986solving.md) | $(N^2 \cdot N^{1/4}, N)$ | `(9, 4)` | Dominated by `(8, 4)` |
| Block Krylov mod $2$ | [coppersmith1994solving](../papers/coppersmith1994solving.md), [kaltofen1995analysis](../papers/kaltofen1995analysis.md), [villard1997further](../papers/villard1997further.md) | $\Omega(N^2)$ sequential | $\ge (8, 4)$ | Cannot beat $T = 8$ |
| High-order lifting / sparse rational | [storjohann2005shifted](../papers/storjohann2005shifted.md), [eberly2006sparse](../papers/eberly2006sparse.md) | $\widetilde{O}(N^{2.5})$–$\widetilde{O}(N^\omega)$ | `T >= 9.48` | Dominated by `(8, 4)` |
| Sub-$\omega$ sparse inversion ($\mathbb{F}_p$) | [eberly2007faster](../papers/eberly2007faster.md), [casacuberta2022faster](../papers/casacuberta2022faster.md) | $O(N^{2.2131})$ | `T = 8.8524` (`22131/2500`) | Dominated by `(8, 4)` |
| Sub-$\omega$ sparse solve ($\mathbb{R}$) | [peng2021solving](../papers/peng2021solving.md) | $O(N^{2.331645})$ | `T = 9.3266` | Dominated by `(8, 4)` |
| **Live Las Vegas Frontier** | `85c319b6`–`5d94c711` | $(N^{7/4}, N^{5/4})$ to $(N^{1.647}, N^{3/2})$ | `(7, 5)` to `(6.589, 6)` | **Strictly sub-quadratic in $N$** |

**Consequence:** Every general black-box sparse solver in the literature requires $\Omega(N^2) = \Omega(n^8)$ bit operations on $N = q^2 = n^4$. Beating `(8, 4)` or entering Gap A/B requires **either** (1) structured sub-$N^2$ multiplication inside an $O(N)$-space algebra (Directions 1–2), **or** (2) shrinking $N \ll n^4$ by breaking Barrier 1 ($q = \Omega(n^2)$, Direction 3).

## Open Scientific Note on `362bd6f9`

`Holindauer`'s accepted `362bd6f9` public note states that *"On chart 01 the branch observation $\ell$ identifies the order of returning operators $\mathcal{S}$ with the grid dual"* with a *"fixed clearing factor $c_B$"* and elementary $b = 3/2$. By Theorem 1 and `test9`, on $E_1 / \mathbb{F}_{16}$ (`|G| = 12`) no single coordinate row of $U$ (across all 4 $V_2$-eigenspaces), direct $Y_{++}$, or any of the 17 quadrics in $\jmath(X)$'s pencil admits a $\operatorname{poly}(q)$ clearing factor $c_B$. Whether `362bd6f9`'s private modules construct a genuinely non-pencil ambient-array realization or contain an unspotted clearing-factor assumption that passed LLM review remains an open verification question; our new research directions pursue self-contained, independently verified routes.

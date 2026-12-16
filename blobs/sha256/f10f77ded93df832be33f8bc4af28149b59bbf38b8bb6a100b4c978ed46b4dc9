---
id: block-toeplitz-approximant-generalized-inverse
title: "Block-Toeplitz Shifted Approximant Basis and Generalized Inverse W0 G W0 = W0"
role: concept
status: verified
licence: CC-BY-4.0
cites: [jeannerod2018approximant, vassilevskawilliams2012multiplying, harvey2021integer, zhang2026binarydlog]
submissions: [6604a380-3e7d-4902-a3f1-2be3a9bc13d8]
relations:
  - { rel: derives-from, target: papers/jeannerod2018approximant.md }
  - { rel: derives-from, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: motivates, target: concepts/two-extraction-folded-wronskian-projector.md }
  - { rel: motivates, target: leads/continuous-wronskian-schedule-25-over-3.md }
---

# Block-Toeplitz Shifted Approximant Basis and Generalized Inverse $W_0 G W_0 = W_0$

> **Navigation:** [Home](../README.md) · [Overview](../overview/00-contract-and-thresholds.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

To compute a compact projection onto the kernel of the $c \times c$ odd-determinant transfer $B_0 \equiv I_c \pmod 2$ over a composite ring $\mathbb{Z}/D\mathbb{Z}$ without dense $O(c^\omega)$ inversion, form left and right block-Krylov matrices of $t_0$ blocks of width $b_0 = c / t_0$ (using cyclic shifts so both Krylov matrices are permutation matrices modulo $2$). Their product $W_0$ is a $c \times c$ block-Toeplitz matrix with odd nonzero determinant over $\mathbb{Z}$, though potentially rank-deficient modulo $D$. Using the divide-and-conquer shifted approximant basis of [jeannerod2018approximant](../papers/jeannerod2018approximant.md), we compute a compact displacement-structured **generalized inverse $G$ satisfying $W_0 G W_0 = W_0$** over $\mathbb{Z}/D\mathbb{Z}$ — with **no** assumption that leading principal minors of $W_0$ are invertible!

## Algebraic Mechanism

1. **Block-Krylov Moment Matrix (`blocks.tex` §17):** Choose power-of-two $t_0$ and $b_0 = c / t_0$. Define the $t_0 \times t_0$ block-Toeplitz matrix $W_0 = (M_{i+j})_{0 \le i, j < t_0}$ from the integer block moments $M_r = U^{\mathsf{T}} B_0^r V \in \mathbb{Z}^{b_0 \times b_0}$ ($0 \le r < 2 t_0 - 1$), computed once over $\mathbb{Z}$ via the $\widetilde{O}(c t_0)$ single-column transfer action (`mixed.tex` §14.2) in $\widetilde{O}(c^2 t_0)$ bit time and $\widetilde{O}(c^2)$ space. Because the cyclic-shifted Krylov matrices $K, Y$ satisfy $K, Y \equiv \text{permutation} \pmod 2$ and $B_0 \equiv I \pmod 2$, $\det W_0$ is odd and $\log_2 |\det W_0| = \widetilde{O}(c t_0)$.
2. **Shifted Approximant Basis (`jeannerod2018approximant` §3, `blocks.tex` §17.1):** Form the $b_0 \times 2b_0$ polynomial matrix $[F(T), -I_{b_0}]$ where $F(T) = \sum_{r=0}^{2 t_0 - 2} M_r T^r$, and run divide-and-conquer `PM-Basis` modulo $T^{2 t_0 - 1}$ over $\mathbb{Z}/D\mathbb{Z}$ (splitting $D$ via the modulus-split rule whenever a non-unit nonzero pivot occurs). This partitions the basis into degree-$< t_0$ kernel vectors (measuring the Krylov corank $h$ with $\sum \lambda h = \widetilde{O}(c t_0)$) and an invertible block-polynomial pair $(U_x, V)$ defining the compact generalized inverse:

$$G y = U_x \left[ V T^{t_0 - 1} y \right]_+ \bmod T^{t_0}, \qquad W_0 G W_0 = W_0 \pmod D.$$

3. **Compact Projector $P_0 = I - K G Y$ & Displacement Expansion:** Since $W_0 = Y K$ and $W_0 G W_0 = W_0$, the matrix $P_0 = I_c - K G Y$ satisfies $P_0 (K G W_0) = 0$ and fixes $\ker B_0$ (as $Y$ carries $B_0$ on the right). Storing the compact polynomial generators of $G$ requires only $\widetilde{O}(c b_0 \lambda) = \widetilde{O}(c^2 \lambda / t_0)$ working bits, and computing the approximant basis + Newton polynomial inverse takes $\widetilde{O}(b_0^{\xi_0} t_0 \lambda)$ bit steps (using fast integer multiplication [harvey2021integer](../papers/harvey2021integer.md) and uniform rational matrix multiplication $\xi_0 < 19/8$ from [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md)). Expanding $G$ into a dense $c \times c$ matrix (or applying it via displacement generators of rank $2 b_0$) reduces to a $(c \times 2 b_0) \times (2 b_0 \times c)$ product plus $O(t_0)$ Horner passes.

## What Transfers vs. What Breaks Here

- **Transfers:** Works unconditionally over arbitrary odd composite rings $\mathbb{Z}/D\mathbb{Z}$ (including prime-power divisors $\ell^e \mid D$) without assuming generic rank profile, because `PM-Basis` either pivots on a unit or splits $D$. Every single identity $W_0 G W_0 = W_0$ and $P_0 K G W_0 = 0$ survives reduction to any later divisor $D' \mid D$.
- **Prime-Power Kronecker / Popov-Index Jump Obstruction (Verified in Edition 002):** Over a non-reduced prime-power ring such as $\mathbb{Z}/p^2\mathbb{Z}$ (specifically tested at $p^2 = 9$ and composite prime-power moduli $833, 1573, 2205, 3575$), a torsion-free rank-deficient block-Toeplitz matrix $W_0$ — for example with Smith normal form $\operatorname{SNF}(W_0) = (1, 1, 0, 0)$ over $\mathbb{Z}/9\mathbb{Z}$ — still admits a generalized inverse $W_0 G W_0 \equiv W_0 \pmod 9$, yet can have **no** $(0^{b_0}, 1^{b_0})$-shifted column-reduced approximant basis whose leading constant block $U^\#(0)$ is invertible modulo $p^2$ (observed on `5/15` random rank-deficient prime-power instances). That failure occurs because a nonzero non-unit pivot $g \in p\mathbb{Z}/p^2\mathbb{Z}$ drops the $\mathbb{F}_p$-reduced shifted degree without vanishing over $\mathbb{Z}/p^2\mathbb{Z}$. Consequently, the **modulus-split rule** $D_1 = g,\; D_2 = D / \gcd(D, g^{\lceil\log_2 D\rceil})$ (forcing descent to a strictly smaller modulus $g$ whenever a non-unit pivot appears, followed by base-$D$ prime-power digit lifting) is algebraically indispensable rather than an optional safeguard.
- **Breaks / Caveats:** The compact storage $\widetilde{O}(c^2 \lambda / t_0)$ shrinks as $t_0$ grows, while the Krylov defect $h$ obeys $\sum \lambda h = \widetilde{O}(c t_0)$ and grows with $t_0$. Balancing these two competing scalings is precisely what determines the optimal continuous schedule $t_0(\lambda) = \Theta(\lambda^{1/2} n^{1/6})$ at $\tau = 1/3$ in [two-extraction-folded-wronskian-projector.md](two-extraction-folded-wronskian-projector.md).

## Measured Evidence & References

- **Primary sources:** [jeannerod2018approximant](../papers/jeannerod2018approximant.md) (§3); [zhang2026binarydlog](../papers/zhang2026binarydlog.md) (§17 `blocks.tex`); [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md) (Thm. 1); [harvey2021integer](../papers/harvey2021integer.md) (Thm. 1.1).
- **Hub leads:** Core Stage-1 algebraic engine of [continuous-wronskian-schedule-25-over-3.md](../leads/continuous-wronskian-schedule-25-over-3.md) and [rectangular-convexity-1445-over-138.md](../leads/rectangular-convexity-1445-over-138.md).

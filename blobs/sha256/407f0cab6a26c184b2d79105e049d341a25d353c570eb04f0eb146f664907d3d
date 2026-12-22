---
id: blocked-carry-tables-and-tensor-power-jumps
title: "Blocked Carry Tables, Short Top-Bit Binary Jumps, and Tensor-Power Contractions"
role: concept
status: verified
licence: CC-BY-4.0
cites: [zhang2026binarydlog, harvey2021integer, vassilevskawilliams2012multiplying, legall2012rectangular, jeannerod2018approximant]
submissions: []
relations:
  - { rel: extends, target: concepts/folded-polynomial-indicator-and-2adic-las-vegas.md }
  - { rel: extends, target: concepts/quartic-circle-secant-pairing-mod-l2.md }
  - { rel: extends, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: bounds, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Blocked Carry Tables, Short Top-Bit Binary Jumps, and Tensor-Power Contractions

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

## Core Question or Claim

In Zhang's `(8, 4)` Las Vegas algorithm ([folded-polynomial-indicator-and-2adic-las-vegas.md](folded-polynomial-indicator-and-2adic-las-vegas.md)), $2$-adic lifting advances **one bit per step** across $e = \widetilde{O}(q^2)$ steps on a $q^2$-dimensional system, paying $q^{2+o(1)}$ bit time per step ($T = q^{4+o(1)} = n^{8+o(1)}$) at $S = q^{2+o(1)} = n^{4+o(1)}$ working bits.

On `2026-12-16`, eight accepted white-box multi-file Las Vegas submissions by `Holindauer` (`362bd6f9` through `1f2584d6`, all `judgment.valid = true`, zero black-box `LV/D/S/R14/K` premises) demonstrated that **spending extra working memory ($S > 4$, specifically $S \in [5, 6]$) breaks the $T = 8$ single-step wall down to $T = 7$ at $S = 5$, $T = 6.8$ at $S = 5.2$, $T = 6.725$ at $S = 5.275$, and $T = 6589/1000 = 6.589$ at $S = 6$**, while keeping the base field unchanged at $q = n^{2+o(1)}$.

## Algebraic Mechanism

### 1. Returning-Operator Algebra $\mathcal{S}$ of Dimension $\Theta(q^2)$

By Proposition 5.2(2) ([quartic-circle-secant-pairing-mod-l2.md](quartic-circle-secant-pairing-mod-l2.md)), the quartic circle-secant transfer operators satisfy exact rational Gram symmetry $M_r^{\mathsf{T}} W M_{r'} = M_{r'}^{\mathsf{T}} W M_r$. Working inside the $O(q^2)$-dimensional algebra $\mathcal{S}$ of returning operators (rather than dense $q^2 \times q^2$ matrices of $q^4$ entries), an element $d \in \mathcal{S}$ and its intermediate-precision inverse $B := d^{-1} \bmod 2^J$ ($J = q^m$ bits) each occupy only **$O(q^{2+m})$ working bits** ($S = 4 + 2m$)!

### 2. Short Top-Bit Binary-Jump Identity (Zero Carry Blowup)

Let $d \in \mathcal{S}$ be a short integer returning operator ($d \equiv I \pmod 2$, entry height $O(\log q)$ bits) and precompute its $J$-bit inverse $B = d^{-1} \bmod 2^J$ once via Newton doubling $B \gets B(2 - d B) \bmod 2^{2^k}$ up to $J = q^m$ bits, together with the exact short-entry quotient
$$Q := \frac{d B - I}{2^J} \in \mathcal{S}.$$
Split $B = 2^{J - \kappa} B_{\mathrm{hi}} + B_{\mathrm{lo}}$ with $\kappa = O(\log q)$ top bits. Given a short-entry residual $r_t$ ($\|r_t\|_1 < 2^\kappa$), define the exact integer quotient using **only the short top bits $B_{\mathrm{hi}}$**:
$$\widetilde{w}_t := \left\lfloor \frac{B_{\mathrm{hi}} r_t}{2^\kappa} \right\rfloor, \qquad r_{t+1} := d \widetilde{w}_t - Q r_t.$$
Setting $\widetilde{x}_t := B r_t - 2^J \widetilde{w}_t$ yields the **exact algebraic identity**
$$r_t - 2^J r_{t+1} = d \widetilde{x}_t, \qquad \frac{\widetilde{x}_t}{2^J} = \left\{\frac{B_{\mathrm{hi}} r_t}{2^\kappa}\right\} + \frac{B_{\mathrm{lo}} r_t}{2^J} \in [0, 2).$$
Because $\widetilde{x}_t \in [0, 2 \cdot 2^J)$ stays bounded by a single extra bit, $\|r_{t+1}\|_\infty \le 2 \|d\|_1 + 1 = q^{O(1)}$ remains $O(\log q)$ bits across **all** $K = e / J = \widetilde{O}(q^{2-m})$ jumps! Telescoping from $t = 0$ to $K - 1$ gives
$$r_0 - 2^{K J} r_K = d \left(B \sum_{t=0}^{K-1} 2^{t J} r_t - 2^J \sum_{t=0}^{K-1} 2^{t J} \widetilde{w}_t\right),$$
so accumulating $\sum 2^{tJ} r_t \bmod L$ and $\sum 2^{tJ} \widetilde{w}_t \bmod L$ plus **one** final modular multiplication by $B \bmod L$ recovers the lifted residues without ever expanding the full $q^4$-bit vector $d^{-1} r_0 \bmod 2^e$.

### 3. Independent Carry-Table Row Blocks and Blocked Tensor Powers

- **Carry-table row-block tradeoff ($T + S = 12$ line):** Splitting the carry table into independent trajectories driven by disjoint row blocks of size parameterized by $m \in (0, 1)$ gives working space $q^{2+m+o(1)}$ ($S = 4 + 2m$) and jump-loop time $q^{4-m+o(1)}$ ($T = 8 - 2m$), provided the structured algebra product and Newton inverse at precision $q^m$ fit inside $q^{4-m+o(1)}$:
  - $m = 1/2$ (`85c319b6`): $(T, S) = (7, 5)$ ($q^{7/2}$ time, $q^{5/2}$ space),
  - $m = 3/5$ (`1f2584d6`): $(T, S) = (34/5, 26/5) = (6.8, 5.2)$,
  - $m = 51/80$ (`a29dd095`): $(T, S) = (269/40, 211/40) = (6.725, 5.275)$.
- **Blocked tensor powers & limiting center ($S \ge 6$):** Using uniform rational tensor-power decompositions of nonidentical blocks (analogous to fast rectangular matrix multiplication, with exponent parameter $b \approx 1.2915\text{--}1.299$) pushes expected bit time down to $T = 6589/1000 = 6.589$ at $S = 6$ (`5d94c711`, $q^{6589/2000}$ time and $q^3$ space).
- **Non-squarefree / prime-power $L$:** Split $L$ by the prime support of the first common denominator $\Delta$; on remaining prime powers, run a second inverse calculation in $\mathcal{S}$ at $O(\log n)$ precision levels with CRT-masked power search and exact subgroup verification $(v^{M/D_2})^{c_z} = G_z^{M/D_2}$, restoring dropped prime powers via recovery without assuming $\mathbb{Z}/L\mathbb{Z}$ is a field.

## What Transfers vs. What Breaks Here

- **Transfers:**
  - Directly populates the Las Vegas Pareto frontier for $S \ge 5$, proving that the Edition-003 $T = 8$ barrier applies **only at $S = 4$** (single-step streaming), not when $S > 4$.
  - Immediately opens **Gap A ($S \in (4, 5)$, $T \in (7, 8)$)** (corresponding to $m \in (0, 1/2)$, completely unpopulated between `(8, 4)` and `(7, 5)`), **Gap B ($S > 6$, $T < 6.589$)**, and **Gap C ($S \in (5.275, 6)$, $T \in (6.589, 6.725)$)**.
- **Breaks / Caveats:**
  - Does **not** break $S < 4$ (Barrier 3) or shrink $q = \Omega(n^2)$ (Barrier 1); `(8, 4)` remains the unique lowest-space Pareto point.
  - Derandomizing the choice of generic short returning operator $d \in \mathcal{S}$ and bridge $C$ back onto the deterministic track (`eigenlabs/binary-field-discrete-log/main`) remains an open research question.

## Measured Evidence & References

- **Evaluated Las Vegas submissions (`eigenlabs/binary-field-discrete-log-las-vegas/main`, Dec 16, 2026, all `judgment.valid = true`, `promotionStatus: null`):**
  - `85c319b6` (`Holindauer`): `(7/1, 5/1)`
  - `1f2584d6` (`Holindauer`): `(34/5, 26/5)`
  - `a29dd095` (`Holindauer`): `(269/40, 211/40)`
  - `5d94c711` (`Holindauer`): `(6589/1000, 6/1)`
  - Dominated: `362bd6f9` `(7, 16/3)`, `dfa0b537` `(689/100, 26/5)`, `88322148` `(20619/3125, 50000/8119)`, `ab256c72` `(41229/6250, 100000/16229)`.
- **Primary literature:** [zhang2026binarydlog](../papers/zhang2026binarydlog.md); [vassilevskawilliams2012multiplying](../papers/vassilevskawilliams2012multiplying.md); [legall2012rectangular](../papers/legall2012rectangular.md); [harvey2021integer](../papers/harvey2021integer.md).

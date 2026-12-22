---
id: las-vegas-8-4-barriers-n4-n2-tisp
title: "Negative Result (Revised Ed. 004): Barriers at S = 4 vs. Blocked-Jump Bypass of T < 8 at S > 4"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, waterhouse1969abelian, voloch1988cyclic, vassilevskawilliams2012multiplying, amanov2026polynomials]
submissions: []
relations:
  - { rel: bounds, target: concepts/folded-polynomial-indicator-and-2adic-las-vegas.md }
  - { rel: bounds, target: concepts/blocked-carry-tables-and-tensor-power-jumps.md }
  - { rel: bounds, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: bounds, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Negative Result (Revised Edition 004): Barriers at $S = 4$ vs. Blocked-Jump Bypass of $T < 8$ at $S > 4$

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Blocked Carry Tables](../concepts/blocked-carry-tables-and-tensor-power-jumps.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

> **Edition 004 Scientific Correction (`2026-12-22`):** Edition 003 stated Barrier 2 ($T = 8$ runtime wall) as blocking $T < 8$ across Zhang's elliptic-transfer framework generally. On `2026-12-16`, `Holindauer` **refuted Barrier 2 whenever extra working space $S > 4$ is allowed**, reaching `(7, 5)` (`85c319b6`), `(6.8, 5.2)` (`1f2584d6`), `(6.725, 5.275)` (`a29dd095`), and `(6.589, 6)` (`5d94c711`) via short top-bit binary jumps in the $O(q^2)$-dimensional returning-operator algebra $\mathcal{S}$, independent carry-table row blocks, and blocked tensor powers ([blocked-carry-tables-and-tensor-power-jumps.md](../concepts/blocked-carry-tables-and-tensor-power-jumps.md)). **Barriers 1 ($q = \Omega(n^2)$), 3 ($S < 4$), 4 (black-box dominance), and the $S = 4$ single-step streaming scope of Barrier 2 all remain unbroken.**

## Refuted Hypothesis

Can a Las Vegas algorithm on `eigenlabs/binary-field-discrete-log-las-vegas/main` improve either Pareto exponent strictly below `(8, 4)` — achieving $T < 8$ expected bit time or $S < 4$ expected peak working bits across **all** degrees $n \ge 1$ — by:
1. Shrinking the base field from $q = \Theta(n^2)$ to $q = \Theta(n)$ (as in Zhang's `paired.tex` special-case construction),
2. Replacing the two-pass $2$-adic carry solver on the $c \times c$ system $A$ ($c = \Theta(n^4)$) with fast matrix multiplication (`FMM`), Peng–Vempala, Nie, Wiedemann modulo $L$, or Block Krylov,
3. Exploiting small-space outer stages or black-box time-space tradeoffs (`TIME[t] -> SPACE[sqrt(t)]`) to push peak working bits below $S = 4$, or
4. Combining the granted premises `LV`, `D`, `S`, `R14`, and `K` from `rules.md` as black boxes?

## Four Structural Barriers

### Barrier 1 — Worst-Case Prime-$n$ Hasse & Interpolation Wall ($N = c = \Theta(n^4)$)

Worst-case complexity must hold for **every** $n \ge 1$, including arbitrarily large prime degrees $n$:
- **Embedding forces $n \mid d$:** Embedding $\mathbb{F}_{2^n} \subseteq \mathbb{F}_{q^d}$ over a polynomial base field $q = 2^l = \operatorname{poly}(n)$ requires $n \mid l d$. For prime $n > l = O(\log n)$, this forces $n \mid d$, hence $d \ge n$.
- **Hasse interval and half-Frobenius trace-multiplicity bounds independently force $q = \Omega(n^2)$:** Guaranteeing an ordinary elliptic curve $E/\mathbb{F}_q$ whose group order $m \in [q + 1 - 2\sqrt{q}, q + 1 + 2\sqrt{q}]$ is a multiple of $4d$ requires the Hasse interval width $4\sqrt{q}$ to exceed $4d$, forcing $q \ge d^2 = \Omega(n^2)$. Independently, Zhang's half-Frobenius trace-subset multiplicity and cyclic-rounding step (Lemma 3.1 and Theorem 3.2) splits $\mathrm{Tr}_{\mathbb{F}_q/\mathbb{F}_2}$ at $s = \sqrt{q}$ and requires $s > 3(4d + 5) = \Omega(d) = \Omega(n)$ to separate root multiplicities modulo $s$, again forcing $q = s^2 = \Omega(n^2)$ even if $(q, d)$ were varied adaptively.
- **Why `paired.tex` ($q = \Theta(n)$) fails on odd/prime $n$:** Zhang's `paired.tex` cuts $q$ to $\Theta(n)$ only when $-1 \in \langle 2 \rangle \pmod \ell$ (so $2$ has even multiplicative order modulo every prime factor $\ell \mid L$), which is impossible whenever $n$ is odd (since $2^n \equiv 1 \pmod \ell$ forces $\operatorname{ord}_\ell(2) \mid n$, an odd integer!).
- **Symmetry quotient cannot reduce $N$ below $\Theta(q^2)$:** The automorphism group on $\mathbb{P}^1(\mathbb{F}_{q^2})$ preserving $\ker(\pi_1^2 + 1)$ and the quartic circle-secant pairing has order only $4$, locking the linear-system dimension at $N = c = \Theta(q^2) = \Theta(n^4)$.

### Barrier 2 — Single-Step $S = 4$ Quadratic Runtime Wall (**Refuted When $S > 4$!**)

At system size $N = c = \Theta(n^4)$ with $2$-adic solution precision $e = \Theta(N \log N)$ bits:
- **Gershgorin determinant bit-length floor:** The odd-determinant transfer $C_0 = (q^3 + 1) I_{P_0} - q A$ is strictly diagonally dominant ($A$ has row sum $q^2 + q + 1$), so Gershgorin's circle theorem yields
$$|\det C_0| \ge (q^3 + 1 - q(q^2 + q + 1))^{P_0} = (q^3 - q^2 - q)^{P_0} = 2^{\Omega(N \log N)}.$$
  Thus any exact integer/rational lift through $A^{-1} y$ requires $\Omega(N \log N)$ bits of $2$-adic precision per coordinate.
- **Why $T \ge 8$ holds under single-step $S = 4$ streaming (general linear solvers):** `LV` advances one bit per step across $e = \widetilde{O}(N)$ steps at $N^{1+o(1)}$ bit work per matvec ($N^{2+o(1)} = n^{8+o(1)}$) using only $O(N) = n^{4+o(1)}$ working bits. General black-box linear-system solvers (dense FMM $N^\omega \ge N^2$, Peng–Vempala $N^{2.332}$, Nie $N^{2.213}$, Wiedemann mod $L$ $N^2 \lambda = n^9$, and unbatched Block Krylov $b_0 t_0 N = N^2$) all sit $\ge N^2$.
- **How `Holindauer` bypassed Barrier 2 at $S \in [5, 6]$ (Edition 004 update):** Working inside the $O(q^2)$-dimensional **returning-operator algebra $\mathcal{S}$** (where an intermediate $J = q^m$-bit inverse $B = d^{-1} \bmod 2^J$ costs only $O(q^{2+m}) = n^{4+2m}$ bits instead of $q^{4+m}$!), short top-bit binary jumps $r_{t+1} = d \widetilde{w}_t - Q r_t$ compress $e = \widetilde{O}(q^2)$ lifting steps into $\widetilde{O}(q^{2-m})$ jumps. Paired with independent carry-table row blocks and blocked tensor powers, this breaks $T < 8$ cleanly whenever $S > 4$: `(7, 5)` (`85c319b6`), `(6.8, 5.2)` (`1f2584d6`), `(6.725, 5.275)` (`a29dd095`), and `(6.589, 6)` (`5d94c711`). Whether $T < 8$ is achievable **at $S = 4$** (without spending $q^{2+m}$ bits for $m > 0$) remains open.

### Barrier 3 — Sublinear-Space Complexity Wall ($S < 4$)

Inspecting every outer phase of the Las Vegas algorithm reveals that **every non-solver stage fits comfortably in $n^{3+o(1)}$ working bits**:
- Field setup & trace-splitting embedding: $\widetilde{O}(n^3)$ bits,
- Curve search & geometric tables: $\widetilde{O}(q n) = n^{3+o(1)}$ bits (or $O(q^{3/2}) = n^{3+o(1)}$ bits for sorted BSGS),
- Adjugate / trace interpolation (`space.tex`): $n^{3+o(1)}$ bits.

Only the $N = \Theta(n^4)$-dimensional linear system $A x = y$ pushes working space to $S = 4$ (storing even a single $O(1)$-bit-per-entry carry vector of length $N$ takes $\Omega(N) = \Omega(n^4)$ bits). Pushing total peak working space strictly below $N = n^4$ while remaining in polynomial bit time $O(N^k)$ requires solving an implicitly defined $N \times N$ integer linear system in $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$, which is an open complexity-theoretic barrier for `DET` (and black-box `TIME[t] -> SPACE[sqrt(t)]` simulation applies to deterministic/Turing computations at $t = n^8 \implies \sqrt{t} = n^4$, giving $S = 4$, not $S < 4$).

### Barrier 4 — Black-Box Premise Dominance

On `eigenlabs/binary-field-discrete-log-las-vegas/main`, the granted premises in `rules.md` are `LV = (8, 4)`, `D = (14, 9)`, `S = (14, 4)`, `R14 = (66/5, 4)`, and `K = (9.6618, 8.486)`. Because `LV` strictly dominates (or ties on space and strictly beats on time) every other granted routine, no black-box wrapper combining granted premises can improve either exponent below `(8, 4)`.

## Quantitative Consequence (Updated Edition 004)

- **At $S = 4$:** `(8, 4)` remains unbroken and is still the sole lowest-space Pareto point; Barriers 1 ($q = \Omega(n^2)$), 3 ($S < 4$), and 4 (black-box dominance) hold across all live evaluated submissions, including all 8 `Holindauer` breakthroughs.
- **At $S > 4$:** Barrier 2 does **not** hold — spending $S = 4 + 2m$ working bits in the returning-operator algebra $\mathcal{S}$ reduces runtime along $T = 8 - 2m$ down to `(6.725, 5.275)` and via blocked tensor powers down to `(6.589, 6)`.
- **Breaking $S < 4$** still requires either $N = o(n^4)$ for arbitrary prime $n$ (escaping Barrier 1) or a breakthrough $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$ solver for structured `DET` (escaping Barrier 3).

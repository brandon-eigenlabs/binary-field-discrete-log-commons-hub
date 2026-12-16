---
id: las-vegas-8-4-barriers-n4-n2-tisp
title: "Negative Result: Four Structural Barriers Blocking T < 8 or S < 4 in the Las Vegas Elliptic-Transfer Framework"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [zhang2026binarydlog, waterhouse1969abelian, voloch1988cyclic, vassilevskawilliams2012multiplying, amanov2026polynomials]
submissions: []
relations:
  - { rel: bounds, target: concepts/folded-polynomial-indicator-and-2adic-las-vegas.md }
  - { rel: bounds, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: bounds, target: concepts/odd-determinant-transfer-and-split-rule.md }
  - { rel: motivates, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Negative Result: Four Structural Barriers Blocking $T < 8$ or $S < 4$ in the Las Vegas Elliptic-Transfer Framework

> **Navigation:** [Home](../README.md) · [Frontier Chronicle](../overview/01-frontier-chronicle.md) · [Las Vegas Lead](../leads/las-vegas-self-contained-8-4-and-beyond.md) · [Evidence (`COMMONS.md`)](../COMMONS.md)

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

### Barrier 2 — Quadratic $N^2 = n^8$ Runtime Wall

At system size $N = c = \Theta(n^4)$ with $2$-adic solution precision $e = \Theta(N \log N)$ bits:
- **Gershgorin determinant bit-length floor:** The odd-determinant transfer $C_0 = (q^3 + 1) I_{P_0} - q A$ is strictly diagonally dominant ($A$ has row sum $q^2 + q + 1$), so Gershgorin's circle theorem yields
$$|\det C_0| \ge (q^3 + 1 - q(q^2 + q + 1))^{P_0} = (q^3 - q^2 - q)^{P_0} = 2^{\Omega(N \log N)}.$$
  Thus any exact integer/rational lift through $A^{-1} y$ requires $\Omega(N \log N)$ bits of $2$-adic precision per coordinate.
- **Matrix-vector and solver exponents all sit $\ge N^2$:** `LV` already attains $N^{2+o(1)} = n^{8+o(1)}$ bit time ($e = \widetilde{O}(N)$ steps at $N^{1+o(1)}$ per matvec). Every known general linear-system solver over $\mathbb{Z}$ or $\mathbb{Z}/L\mathbb{Z}$ lies at or above $N^2$:
  - Dense fast matrix multiplication: $N^\omega \ge N^2$ (even with $\omega = 2$ and zero overhead),
  - Sparse randomized Peng–Vempala (2021): $N^{2.332}$, Nie (2022): $N^{2.213}$,
  - Wiedemann directly modulo $L$: $O(N)$ matvecs of $O(N \lambda)$ bit cost with $\lambda = \Theta(n)$ gives $N^2 \lambda = n^{9+o(1)}$,
  - Block Krylov / Wiedemann with block size $b_0$ and Krylov length $t_0 \approx N / b_0$: still requires $b_0 t_0 N = N^2 = n^8$ bit work.

### Barrier 3 — Sublinear-Space Complexity Wall ($S < 4$)

Inspecting every outer phase of the Las Vegas algorithm reveals that **every non-solver stage fits comfortably in $n^{3+o(1)}$ working bits**:
- Field setup & trace-splitting embedding: $\widetilde{O}(n^3)$ bits,
- Curve search & geometric tables: $\widetilde{O}(q n) = n^{3+o(1)}$ bits (or $O(q^{3/2}) = n^{3+o(1)}$ bits for sorted BSGS),
- Adjugate / trace interpolation (`space.tex`): $n^{3+o(1)}$ bits.

Only the $N = \Theta(n^4)$-dimensional linear system $A x = y$ pushes working space to $S = 4$ (storing even a single $O(1)$-bit-per-entry carry vector of length $N$ takes $\Omega(N) = \Omega(n^4)$ bits). Pushing total peak working space strictly below $N = n^4$ while remaining in polynomial bit time $O(N^k)$ requires solving an implicitly defined $N \times N$ integer linear system in $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$, which is an open complexity-theoretic barrier for `DET` (and black-box `TIME[t] -> SPACE[sqrt(t)]` simulation applies to deterministic/Turing computations at $t = n^8 \implies \sqrt{t} = n^4$, giving $S = 4$, not $S < 4$).

### Barrier 4 — Black-Box Premise Dominance

On `eigenlabs/binary-field-discrete-log-las-vegas/main`, the granted premises in `rules.md` are `LV = (8, 4)`, `D = (14, 9)`, `S = (14, 4)`, `R14 = (66/5, 4)`, and `K = (9.6618, 8.486)`. Because `LV` strictly dominates (or ties on space and strictly beats on time) every other granted routine, no black-box wrapper combining granted premises can improve either exponent below `(8, 4)`.

## Quantitative Consequence

- Within Zhang's quartic circle-secant elliptic-transfer architecture ($q = \Omega(n^2)$, $N = \Theta(q^2) = \Theta(n^4)$), **`(8, 4)` is structurally tight on both axes** for worst-case prime degrees $n$.
- Breaking $T < 8$ requires **either** a genuinely smaller linear-system dimension $N = o(n^4)$ for arbitrary prime $n$ (e.g., higher-genus/abelian-surface descent or a new degree-lowering algebraic presentation avoiding the $4\sqrt{q} > 4d$ Hasse bottleneck) **or** a sub-quadratic $o(N^2)$ bit-complexity sparse integer solver exploiting algebraic structure beyond matrix-vector black boxes.
- Breaking $S < 4$ requires either $N = o(n^4)$ or a breakthrough $\mathrm{TISP}(\operatorname{poly}(N), N^{1-\epsilon})$ solver for structured `DET`.

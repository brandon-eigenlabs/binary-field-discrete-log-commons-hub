---
id: transitive-association-scheme-and-equivariant-incidences
title: "Lead: Transitive Association-Scheme & Equivariant Incidence Algebras (c_B = 1 by Construction)"
role: lead
status: refuted-negative
licence: CC-BY-4.0
cites: [joux2014index, barbulescu2014heuristic, granger2018discrete, zhang2026binarydlog, alder1981algorithmic, strassen1988asymptotic]
submissions: []
relations:
  - { rel: related, target: negatives/transitive-association-scheme-isolation-dichotomy.md }
  - { rel: extends, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
  - { rel: derives-from, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: extends, target: leads/las-vegas-self-contained-8-4-and-beyond.md }
---

# Lead: Transitive Association-Scheme & Equivariant Incidence Algebras ($c_B = 1$ by Construction)

> **Navigation:** [Home](../README.md) · [Maximal-Order Trace Barrier](../negatives/maximal-order-trace-and-blackbox-sparse-barriers.md) · [Streamed-B Gap A](../concepts/streamed-b-stored-r-gap-a-binary-jumps.md) · [Genus-2 Kummer Lead](genus-two-kummer-presentations-below-n2-base.md)

## Core Hypothesis

Edition 008's [Maximal-Order Trace Theorem](../negatives/maximal-order-trace-and-blackbox-sparse-barriers.md) pinpoints the exact root cause of Obstruction 1: Zhang's elliptic quartic $\jmath(E_1) \subset \mathbb{P}^3(\mathbb{F}_q)$ has automorphism group of size only $4$ ($V_2$), so $U_{++}$ is not a homogeneous space and its returning algebra $\mathcal{S} \cong \mathbb{Q} \times K_{72}$ generates non-principal / huge-norm ideals at every coordinate row.

**By contrast**, in ANY incidence system $(X, \mathcal{B})$ carrying a **transitive automorphism group $H$** whose commuting incidence operators form a **Bose–Mesner algebra / commutative association scheme** ($0/1$ adjacency matrices $\sum_{j=0}^{d-1} A_j = J$), the single-row map $\Phi_{x_0}(A_j) = e_j$ satisfies **$c_B = 1$ identically** — completely eliminating Obstruction 1 by construction!

## Three Concrete Testable Families

1. **$\mathrm{PGL}_2(\mathbb{F}_q)$-Equivariant Relation Matrices on $\mathbb{P}^1(\mathbb{F}_{q^2})$ ([joux2014index](../papers/joux2014index.md), [barbulescu2014heuristic](../papers/barbulescu2014heuristic.md), [granger2018discrete](../papers/granger2018discrete.md)):**
   - $\mathrm{PGL}_2(\mathbb{F}_q)$ acts $3$-transitively on $\mathbb{P}^1(\mathbb{F}_q)$ and transitively on $\mathbb{P}^1(\mathbb{F}_{q^2}) \setminus \mathbb{P}^1(\mathbb{F}_q)$ (size $q^2 - q$). Any $\mathrm{PGL}_2(\mathbb{F}_q)$-invariant transfer/Gram operator lies in the Hecke algebra of $(\mathrm{PGL}_2(\mathbb{F}_q), \mathbb{F}_{q^2}^\times/\mathbb{F}_q^\times)$, which IS a commutative association scheme with $c_B = 1$ and explicit closed-form structure constants.
   - **Key research question:** Can a $\mathrm{PGL}_2(\mathbb{F}_q)$-equivariant bilinear relation system over $\mathbb{F}_{q^2}$ be endowed with a **rigorous mod-$L^2$ secant/pairing certificate** (removing the heuristic full-rank assumption of Joux/BGJT)?
2. **Group-Equivariant $E_1(\mathbb{F}_{q^2})$-Translation Operators ($\tau = 2$ via 2D Bluestein FFT!):**
   - Although $\mathbb{Z}[E_1(k_2)]^+$ cannot contain Zhang's non-abelian $K_{72}$, if the relation system itself is formulated directly on the $E_1(k_2)$-homogeneous space (rather than mixing $E_1$ and its twist $\widetilde{E}_1$ via $\mathbb{P}^3$ plane sections), translation-invariant operators multiply in **$q^{2+o(1)}$ time ($\tau = 2$, $c_B = 1$)** via 2D Bluestein FFT.
   - **Exact Pareto payoff (`test9` verified):** Plugging $(\tau = 2, c_B = 1)$ into single-trajectory binary jumps ($J = q^m, K = q^{2-m}$) gives $(T, S) = (8 - 2m, 4 + 2m)$: **`(22/3, 14/3)`** at $m = 1/3$ (Gap A), **`(15/2, 9/2)`** at $m = 1/4$ (Gap A), and **`(6, 6)`** at $m = 1$ — **shattering `5d94c711` `(6.589, 6)` by `589/1000`!**
3. **Hermitian / Deligne–Lusztig Unital Designs ($\mathrm{PGU}_3(\mathbb{F}_q)$ 2-Transitive Action):**
   - The Hermitian curve $H: y^q + y = x^{q+1}$ over $\mathbb{F}_{q^2}$ has $q^3 + 1$ points with $2$-transitive automorphism group $\mathrm{PGU}_3(\mathbb{F}_q)$; plane sections form a classical unital design generating a Bose–Mesner algebra with $c_B = 1$.

## Test Protocol & Stop Criteria

- Prototype $\mathrm{PGL}_2(\mathbb{F}_q)$-equivariant and $E_1(k_2)$-equivariant relation matrices on $\mathbb{F}_8$ and $\mathbb{F}_{16}$, testing (a) whether the kernel isolates the true discrete logarithm vector $x^* \bmod L$ up to a common unit, and (b) whether an exact $\bmod L^2$ Gram pairing certifies rank $1$ unconditionally.
- **Stop Criteria:** Promote to full Las Vegas proof construction if an equivariant $c_B = 1$ system achieves certified rank-1 isolation; otherwise document the exact kernel/pairing obstruction as a negative result.

## Edition 010 Resolution — `refuted-negative`

Direction 2 (`317,131/317,131` AST 0-float PASS): **REFUTED** (`3/3` NO-GO) by the Transitivity–Isolation Dichotomy across $\mathrm{PGL}_2(\mathbb{F}_q)$, $E_1(k_2)$-translation (Circulant-Rank Theorem), and $\mathrm{PGU}_3(\mathbb{F}_q)$ Hermitian unital designs. See [transitive-association-scheme-isolation-dichotomy.md](../negatives/transitive-association-scheme-isolation-dichotomy.md).

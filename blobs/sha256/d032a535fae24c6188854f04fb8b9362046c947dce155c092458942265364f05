---
id: genus-two-kummer-presentations-below-n2-base
title: "Lead: Breaking Barrier 1 (q = Omega(n^2)) via Genus-2 Hyperelliptic Jacobians and Kummer Surfaces"
role: lead
status: refuted-negative
licence: CC-BY-4.0
cites: [couveignes2009elliptic, kleinjung2021quasipoly, waterhouse1969abelian, voloch1988cyclic, zhang2026binarydlog, dixon1982exact, storjohann2005shifted, casacuberta2022faster]
submissions: []
relations:
  - { rel: related, target: negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md }
  - { rel: extends, target: concepts/elliptic-presentation-and-cm-existence.md }
  - { rel: derives-from, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: bounds, target: negatives/las-vegas-8-4-barriers-n4-n2-tisp.md }
---

# Lead: Breaking Barrier 1 ($q = \Omega(n^2)$) via Genus-2 Hyperelliptic Jacobians and Kummer Surfaces

> **Navigation:** [Home](../README.md) · [Elliptic Presentations](../concepts/elliptic-presentation-and-cm-existence.md) · [Maximal-Order & Black-Box Barriers](../negatives/maximal-order-trace-and-blackbox-sparse-barriers.md) · [S = 4 Barriers](../negatives/las-vegas-8-4-barriers-n4-n2-tisp.md)

## Core Hypothesis

Every algorithm in the current Las Vegas and deterministic frontiers shares **Barrier 1 ($q = \Omega(n^2)$, $N = \Theta(q^2) = \Theta(n^4)$)**, which traces directly to [waterhouse1969abelian](../papers/waterhouse1969abelian.md) and [couveignes2009elliptic](../papers/couveignes2009elliptic.md): for a genus-$1$ elliptic curve $E_1 / \mathbb{F}_q$, the Hasse interval $[q + 1 - 2\sqrt{q}, q + 1 + 2\sqrt{q}]$ has width $4\sqrt{q}$, so guaranteeing $4d \mid |E_1(\mathbb{F}_q)|$ with $d = 2n$ forces $4\sqrt{q} > 4d \implies q > 4 n^2$.

**Long-horizon breakthrough:** Replacing the genus-$1$ curve $E_1 / \mathbb{F}_q$ with a **genus-$2$ hyperelliptic curve $C / \mathbb{F}_q$** gives Jacobian group order $|J_C(\mathbb{F}_q)| = q^2 + O(q^{3/2})$ with Weil-interval width $\Theta(q^{3/2})$:
- A cyclic $\mathbb{F}_q$-rational $d$-torsion subgroup ($d = 2n$) exists already at **$q = n^{1 + o(1)}$** (and even $q = n^{2/3 + o(1)}$ by the Weil interval width $\Theta(q^{3/2}) > d$)!
- Geometrically, the **Kummer surface** $\mathcal{K}_C = J_C / \{\pm 1\} \subset \mathbb{P}^3(\mathbb{F}_q)$ is an explicit **quartic surface in $\mathbb{P}^3(\mathbb{F}_q)$** with $\Theta(q^2)$ points and rich $(16_6)$ Kummer hyperplane/Richelot $(2,2)$-isogeny geometry, directly generalizing Zhang's quartic curve $\jmath(E_1) \subset \mathbb{P}^3(\mathbb{F}_q)$ (and paralleling [kleinjung2021quasipoly](../papers/kleinjung2021quasipoly.md)'s twisted/Kummer field models).

## Exact Pareto Payoff (`test9_maximal_order_and_2row_snf.py` Verified)

Because Barrier 1 is the **only** reason plain [dixon1982exact](../papers/dixon1982exact.md) 2-adic lifting sits at `(8, 4)` (and [casacuberta2022faster](../papers/casacuberta2022faster.md) sits at `8.8524`), ANY polynomial-size $N = \Theta(q^2)$ certified linear system at smaller $q$ **instantly shatters the entire live 5-point Las Vegas frontier WITHOUT needing Obstruction 1 or returning-operator algebras at all**:

| Base Field $q$ | System Dim $N = q^2$ | Plain Dixon `(N^2, N)` | Casacuberta–Kyng `N^{2.2131}` | vs. Live Frontier (`(8, 4)` to `(6.589, 6)`) |
|---|---|---|---|---|
| $q = n^2$ (genus 1) | $N = n^4$ | `(8, 4)` | `T = 8.8524` | Current lowest-space anchor |
| $q = n^{3/2}$ | $N = n^3$ | **`(6, 3)`** | `T = 6.6393` | **Dominates BOTH `(8, 4)` AND `(6.589, 6)`!** |
| $q = n^{1}$ (genus 2) | $N = n^2$ | **`(4, 2)`** | `T = 4.4262` | **Simultaneously breaks $S < 4$ AND $T < 6.589$!** |

## Proof Obligations & Test Protocol

1. **Genus-2 Abelian Period & Trace Interpolation:** Construct an explicit $\mathbb{F}_{q^d}$ embedding via $d$-torsion translation on $J_C(\mathbb{F}_q)$ (extending [couveignes2009elliptic](../papers/couveignes2009elliptic.md)) at $q = n^{1+o(1)}$ and verify two-round trace interpolation still isolates a generating sample set of size $O(q)$.
2. **Quartic Kummer / $(2,2)$-Isogeny Relation System:** Construct sparse degree-$O(1)$ relations on $\mathcal{K}_C(\mathbb{F}_q)$ (or $C(\mathbb{F}_{q^2})$) of dimension $N = \Theta(q^2)$ and test whether a $\bmod L^2$ secant/Weil-pairing identity certifies rank-1 projection onto the true discrete logarithms without heuristic independence assumptions.
3. **Stop Criteria:** Verify on small binary genus-2 curves over $\mathbb{F}_8, \mathbb{F}_{16}$ whether the Kummer hyperplane relation system has certified rank 1 mod $L$ and $O(q^2)$ sparse matvec cost; record any structural obstructions (e.g., lack of a $\bmod L^2$ Gram symmetry on quartic surfaces vs. quadric intersections) as a quantified negative result.

## Edition 010 Resolution — `refuted-negative`

Direction 3 (`825/825` AST 0-float PASS): broke Barrier 1 for cyclic $d$-torsion ($q = O(n^{2/3})$) and discovered Char-2 Kummer Polarity Factorization, but **REFUTED** for single-translation/deterministic decoding by 4 obstructions (quadric asymmetry, `0/204` pencil splits, polarity $N/2$ $\mathbb{Q}$-nullity, Katz–Weil $q=\Omega(n)$ floor). Narrow residual crack tracked in [multi-translation-kummer-and-lv-decoding.md](multi-translation-kummer-and-lv-decoding.md). See [genus-two-kummer-polarity-nullity-and-decoding-floor.md](../negatives/genus-two-kummer-polarity-nullity-and-decoding-floor.md).

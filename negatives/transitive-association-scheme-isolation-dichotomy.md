---
id: transitive-association-scheme-isolation-dichotomy
title: "Negative Result: The Transitivity-Isolation Dichotomy for Equivariant Incidence Algebras (Direction 2)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [joux2014index, barbulescu2014heuristic, granger2018discrete, cheng2014traps, couveignes2008galois, delsarte1973association, higman1987coherent, ruck1994hermitian, bluestein1970linear, zhang2026binarydlog]
submissions: []
relations:
  - { rel: refutes, target: leads/transitive-association-scheme-and-equivariant-incidences.md }
  - { rel: extends, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: bounds, target: concepts/streamed-b-stored-r-gap-a-binary-jumps.md }
---

# Negative Result: The Transitivity–Isolation Dichotomy for Equivariant Incidence Algebras (Direction 2)

> **Navigation:** [Home](../README.md) · [Maximal-Order Trace Barrier](maximal-order-trace-and-blackbox-sparse-barriers.md) · [Refuted Lead: Association Schemes](../leads/transitive-association-scheme-and-equivariant-incidences.md) · [Literature Transfer Map](../overview/03-literature-map-and-transfer-matrix.md)

## Verdict & Verification Summary

- **Verdict:** **DEFINITIVE `NO-GO`** across all three transitive/equivariant families (`Exp 2A: PGL_2(F_q)`, `Exp 2B: E_1(F_{q^2})`, `Exp 2C: PGU_3(F_q)` Hermitian unital).
- **Exact Verification:** **`317,131 / 317,131` exact assertions PASS** (`test_dir2_equivariant.py`, `1,717 ms`, AST-audited: `0` float literals, `0` `float()` calls, `0` `/` operators).

## Unified Principle — The Transitivity–Isolation Dichotomy

Together with Edition 008's [Maximal-Order Trace Theorem](maximal-order-trace-and-blackbox-sparse-barriers.md) and [higman1987coherent](../papers/higman1987coherent.md), Direction 2 proves a sharp structural trade-off:
- **Too little symmetry ($|\operatorname{Aut}| = 4$, Zhang's quartic pencil):** Enables rank-1 isolation and a $\bmod L^2$ witness $\Psi$, but creates $\Theta(q^2)$ fibers with uncontrollable single-row ideal norms (`0/257` + `0/81`).
- **Vertex-transitive symmetry ($c_B = 1$ via [delsarte1973association](../papers/delsarte1973association.md)):** Every non-trivial $H$-invariant kernel containing the discrete-log vector must span an entire $H$-orbit / irrep / Fourier support of dimension $\Omega(q) \gg 1$ (or collapse to full rank); conversely, breaking $H$-symmetry with a fixed degree-$d$ Frobenius relation immediately destroys $c_B = 1$ and recreates Obstruction 1.

## Three Quantified Obstruction Theorems

### 1. Exp 2A — $\mathrm{PGL}_2(\mathbb{F}_q)$ on $X = \mathbb{P}^1(\mathbb{F}_{q^2}) \setminus \mathbb{P}^1(\mathbb{F}_q)$ (Joux / BGJT / GKZ)
- Verified exact Bose–Mesner algebra $\mathcal{A}_{\mathrm{BM}}$ of dimension $q$ (`4` for $q=4$, `8` for $q=8$) with $c_B = 1$, and exact decomposition $\mathbb{C}[X] \cong \mathbf{1} \oplus (q/2) V_{q-1} \oplus ((q-2)/2) V_{q+1}$ (**zero non-trivial 1D irreps**).
- **Irrep-Dimension Wall:** For norm-1 primes $\ell \mid (q^d + 1)/(q + 1)$ (`13, 41, 19`), the true discrete-log vector $v_X$ lives natively on $X$ and its $\mathrm{PGL}_2(\mathbb{F}_q)$-orbit has exact $\mathbb{F}_\ell$-dimension **`6`** (`q=4, d=3`), **`3 = q - 1`** (`q=4, d=5`), and **`28 = |X|/2`** (`q=8, d=3`) — unconditionally blocking 1D kernel isolation by any $\mathrm{PGL}_2$-invariant operator.
- **Symmetry Destruction & Missing $\bmod \ell^2$ Witness:** Joux's actual bilinear relation matrix $M_X$ attains $\operatorname{rank}_{\mathbb{Q}} = |X|$ and $\operatorname{rank}_{\mathbb{F}_\ell} = |X| - 1$ ONLY by destroying symmetry: for generic degree-2 $h_0$ (`q=8, d=3`), $|\operatorname{Aut}_{\mathrm{PGL}_2}(M_X^T M_X)| = \mathbf{1/504}$, diagonals vary (`[19..23]`), $\deg\min\mathrm{poly}(M_X^T M_X) = \mathbf{56} = |X|$ (regenerating Obstruction 1), integer SNF has spurious prime drop `p = 11`, and no Zhang-style orthogonal $\bmod \ell^2$ witness $\Psi$ exists.

### 2. Exp 2B — $E_1(\mathbb{F}_{q^2})$-Translation-Equivariant Group Ring ($\tau = 2$ via [bluestein1970linear](../papers/bluestein1970linear.md))
Tested on $q \in \{4, 8, 16\}$, $m \in \{6, 12, 12\}$, $d = 3$, $\ell \in \{7, 73, 13\}$, $|\Gamma| = |E_1(k_2)| \in \{24, 72, 264\}$:
- **Principal-Divisor Non-Vanishing:** Shifted collinearity triples $M_3$ and degree-4 principal divisors $M_4$ satisfy $M_3^T M_3, M_4^T M_4 \in \mathbb{Z}[\Gamma]$ ($c_B = 1$, $\tau = 2$), yet exact Miller evaluations confirm $M_3 w^* \not\equiv 0$ (`36/48, 144/144, 504/528` nonzero) and $M_4 w^* \not\equiv 0$ (`42/72, 216/216, 744/792` nonzero), matching $\sum \operatorname{ord}_U(g) w^*_{\mathrm{raw}}(U) \equiv \Lambda(\nu^*(g)(P)) \pmod{\ell}$ identically.
- **Exact Circulant-Rank / Fourier-Support Obstruction:** Every $\Gamma$-translation-invariant matrix $M$ killing $w^*$ mod $\ell$ satisfies $\dim \ker_{\mathbb{F}_\ell}(M) \ge \operatorname{rank}_{\mathbb{F}_\ell}(C(w^*)) = |\operatorname{supp}(\mathcal{F}_\Gamma(w^*))|$. Across all three curves, both $w^*$ and $w^*_{\mathrm{raw}}$ saturate the full $G$-equivariant bound **`|T_1| = 2(q+1) - m`** (`4, 6, 22`).
- **Néron–Severi / Hasse–Weil Twist-Coupling Obstruction:** On $E_1 \times E_1$, $\tau$-invariant curves splitting over $E_1(k_2)$ without twist coupling reduce to $\Delta_S$ ($G$-scaling) and $\Delta^-_S$ (anti-diagonal $F_S$ rank on $T_1$ capped at `2` across all $q \in \{4, 8, 16\}$); $|2F_1+2F_2|$ pulls back from $\mathbb{P}^1 \times \mathbb{P}^1$ and mixes $E_1$ with $\widetilde{E}_1$ (pure-$E_1$ $k$-circles collapse `15/68 -> 5/520 -> 4/4,112` at $q=16$, `< |T_1|/2 = 11`); higher $(3,3)$ classes fail Hasse–Weil (`6 < 15, 10 < 27, 8 < 51`).

### 3. Exp 2C — Hermitian Curve $H: y^q + y = x^{q+1}$ Unital Design ($\mathrm{PGU}_3(\mathbb{F}_q)$, [ruck1994hermitian](../papers/ruck1994hermitian.md))
- **2-Transitive Full-Rank Collapse:** Verified $2$-$(q^3+1, q+1, 1)$ unital on $q = 2$ (`|H|=9, b=12`, `72/72` 2-transitive) and $q = 4$ (`|H|=65, b=208`, `4,160/4,160`), $M_H^T M_H = (q^2 - 1)I + J$ ($c_B = 1$), and exact integer SNF **`diag(1^6, 3^3)`** ($q=2$) and **`diag(1^{52}, 5^{13})`** ($q=4$) — **zero right kernel** mod every DLP prime $\ell \nmid (q + 1)$.
- **Rigid-Order Exponential-$q$ Blowup:** Rigid $J_H(\mathbb{F}_{q^2})$ (exponent $q + 1$) and $|\mathrm{PGU}_3(\mathbb{F}_q)|$ force $n \mid (2^{6l} - 1)$, giving $q \ge 2^{(n-1)/6}$ (exponential) on all 12 tested primitive-root primes $n \in \{5, 11, \dots, 101\}$.
- **Cube-Size $N = q^3$ Frontier Wall (Exact `Fraction` Audit):** Even with idealized $\tau_N = 1$ binary jumps $(T, S) = (3\alpha(2-\theta), 3\alpha(1+\theta))$, $\alpha = 2$ and $\alpha = 3/2$ are 100% strictly dominated by the live frontier for all $\theta \in [0, 1/2]$; beating the frontier requires $\alpha < \mathbf{6589/4500} \approx 1.4642$ (or `< 12589/9000` at $S \le 6$, `< 4/3` at $S \le 5$).

---
id: genus-two-kummer-polarity-nullity-and-decoding-floor
title: "Negative Result: Genus-2 Kummer Polarity Half-Space Nullity, Quadric Asymmetry, and Unconditional Decoding Floor (Direction 3)"
role: negative-result
status: refuted-negative
licence: CC-BY-4.0
cites: [couveignes2009elliptic, couveignes2013fast, howe2009jacobians, maisner2002abelian, cantor1987jacobian, koblitz1989hyperelliptic, gaudry2007theta, cosset2015isogenies, gonzalezhernandez2026kummer, denef2006kedlaya, zhang2026binarydlog, dixon1982exact]
submissions: []
relations:
  - { rel: refutes, target: leads/genus-two-kummer-presentations-below-n2-base.md }
  - { rel: extends, target: negatives/maximal-order-trace-and-blackbox-sparse-barriers.md }
  - { rel: motivates, target: leads/multi-translation-kummer-and-lv-decoding.md }
---

# Negative Result: Genus-2 Kummer Polarity Half-Space Nullity, Quadric Asymmetry, and Unconditional Decoding Floor (Direction 3)

> **Navigation:** [Home](../README.md) · [Refuted Lead: Genus-2 Kummer Presentations](../leads/genus-two-kummer-presentations-below-n2-base.md) · [New Lead: Multi-Translation Kummer & LV Decoding](../leads/multi-translation-kummer-and-lv-decoding.md) · [Literature Transfer Map](../overview/03-literature-map-and-transfer-matrix.md)

## Verdict & Verification Summary

- **Verdict:** **DEFINITIVE `NO-GO`** for single-translation genus-2 Kummer surfaces, $(2,3)/(3,3)$ quadric curves, and deterministic Katz–Weil / Zhang Thm. 3.2 decoding below $N = n^4$ — accompanied by a **genuinely new positive algebraic identity** (*Characteristic-2 Kummer Polarity Factorization*) and **four quantified obstructions**.
- **Exact Verification:** **`825 / 825` exact assertions PASS** (`test_dir3_kummer.py`, `1.1s`, AST-audited: `0` float literals, `0` `float()` calls, `0` `ast.Div` operators).

## Positive Findings Verified

1. **Barrier 1 IS Broken for Cyclic $d$-Torsion ($q = O(n^{2/3})$):** Enumerating/sampling ordinary smooth binary genus-2 curves $y^2 + h(x)y = f(x)$ hits all primes $d \in \{5, 7, 11, 13, 17, 19, 23, 29, 37, 41\} > 4$ on $\mathbb{F}_4$ (`17` imaginary orders in `[6..48]` + real odd orders), `13/18` primes in `(8, 80)` up to `d = 71` on $\mathbb{F}_8$ (`49` orders), and `42/56` primes in `(16, 300)` up to `d = 263` on $\mathbb{F}_{16}$ (`132` orders), with exact Cantor group-law and live Lang lifts verified on $q=4, d=5, L=31$ and $q=2, d=7, L=127$.
2. **Characteristic-2 Kummer Polarity Factorization Theorem:** With the regular char-2 4th Kummer coordinate
   $$k_4(D) = \frac{(h_2 u_0 + h_0) v_1 + (h_2 u_1 + h_1) v_0 + u_0^2 + f_3 u_0 + f_1}{u_1}, \qquad \kappa(D) = (1 : u_1 : u_0 : k_4)$$
   (strictly even on all `484` points of $J_C(\mathbb{F}_{16})$ and cutting a unique quartic in $\mathbb{P}^3$, `rank 34/35`), the biquadratic addition denominator is an exact square $L_0(\kappa)^2$ and on the Mumford plane $\Pi = \{k_4 = 0\} \cong \mathbb{P}^2$ all three Plücker pairs $(0,1),(0,2),(1,2)$ factor identically as $L_*(\kappa) \cdot M_{ab}(1, u_1, u_0)$ (`353/353` points verified) where $B_D = [M_{12} \mid M_{02} \mid M_{01}] \in \mathrm{GL}_3(\mathbb{F}_q)$ is a symmetric polarity. On the live $q=2, d=7, L=127$ Lang lift $P_7$, **all `21/21` line relations and `7/7` conjugation relations hold identically** for true discrete logs mod `127`.

## Four Quantified Structural Obstructions

1. **Quadric Bidegree Asymmetry & Automorphism Wall (Exp 3C-i):** Smooth $(2,3)$ curves on $\mathbb{P}^1 \times \mathbb{P}^1$ (`|C(F_4)|=10`, `21` split sections; `|C(F_8)|=7`, `4` split sections) fail non-split quadric Frobenius-swap invariance $(X,Y)\mapsto(Y^q,X^q)$ (mapping $(2,3) \mapsto (3,2)$) and lack $\mathrm{Mat}_2$ determinantal pairings; $(3,3)$ curves have genus $4$ ($|\operatorname{Aut}(C)| \le 252$, no order-$d$ group translation) and degree $6 > 4$.
2. **Surface Pencil Codimension-9 Non-Splitting Wall ($N = q^2$, Exp 3C-ii(a)):** Because $\dim J_C = 2 > 1$, pullbacks of Hermitian $k$-planes $B(\psi(U), \psi(U+D_0)) = 0$ lie in a $\mathbb{P}^3 \subset \mathbb{P}^{15} = |4\Theta|$ missing the codimension-9 locus of theta-split divisors (**`0 / 204`** non-degenerate Hermitian $k$-planes contain even a single translate $\Theta_D$ on $J_C(\mathbb{F}_{16})$).
3. **Polarity Half-Space $\mathbb{Q}$-Nullity Wall ($N = q^4$, Exp 3C-ii(b)):** The symmetric char-2 polarity incidence matrix $A$ on $\mathbb{P}^2(\mathbb{F}_{q^2})$ satisfies $A^2 = q^2 I + J$ and $\operatorname{Tr}(A) = q^2 + 1$ over $\mathbb{Z}$ (verified on $\mathbb{P}^2(\mathbb{F}_4)$ [`Tr=5, m_+=m_-=10`] and $\mathbb{P}^2(\mathbb{F}_{16})$ [`Tr=17, m_+=m_-=136`]), forcing an **exact $\mathbb{Q}$-nullity of $\frac{q^2(q^2+1)}{2} \approx N/2$ with zero rank drop mod $L$** (`raw rank = 11/21`, `+conj rank = 14/21` identically across all 10 tested primes `{3, 5, 7, 11, 13, 31, 43, 127, 1009, 1000003}`). Meanwhile, pairs involving $k_4$ have irreducible quadratic numerators, $2$-torsion shifts map $\Pi \mapsto \Pi_T \ne \Pi$ (increasing nullity), and full $(\mathbb{P}^3)^*(\mathbb{F}_{q^2})$ has $N = q^6 \ge n^4$ even at $q = n^{2/3}$.
4. **Unconditional Generation & Target-Decoding Floor (Exp 3B):** Over $\mathbb{F}_q$, BOTH Katz–Weil $\binom{d-1}{g} q^{g/2} < q^g$ and Zhang Theorem 3.2 $g$-variable cyclic rounding STILL force $q = \Omega(n^2)$ for fixed $g = O(1)$. Shifting the sample field to $\mathbb{F}_{q^2}$ lowers both to **$q = \Theta(n)$** (`PM-Basis` cost `(6, 4)`), which immediately squeezes any $N = \Theta(q^4)$ Mumford-plane system back to $N = \Omega(n^4)$ (tying `(8, 4)` unless Las Vegas randomized decoding breaks $q = \Omega(n)$ — tested in [multi-translation-kummer-and-lv-decoding.md](../leads/multi-translation-kummer-and-lv-decoding.md)).
